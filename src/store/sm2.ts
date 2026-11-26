import type { BttQuestion } from '../types/schema';
import type { AppProgressState, QuestionRecord } from './types';

export const DAY_MS = 24 * 60 * 60 * 1000;
export const MINUTE_MS = 60 * 1000;

/**
 * Creates a fresh default QuestionRecord before first answer.
 */
export function createEmptyRecord(questionId: string, now = Date.now()): QuestionRecord {
  return {
    questionId,
    attempts: 0,
    correctCount: 0,
    wrongCount: 0,
    consecutiveCorrect: 0,
    mastered: false,
    inMistakeBook: false,
    lastAnsweredAt: now,
    lastSelectedOption: -1,
    easeFactor: 2.5,
    intervalDays: 0,
    repetitions: 0,
    nextReviewAt: now,
  };
}

/**
 * Updates a QuestionRecord using SuperMemo SM-2 spaced repetition + "3-streak Mastered (三连对斩题)" progression.
 *
 * Quality mapping:
 * - Wrong answer: quality = 1 -> resets repetitions & consecutiveCorrect to 0, puts into Mistake Book, schedules immediate review (due now).
 * - Correct answer (normal): quality = 4 -> advances SM-2 interval (1d -> 3d -> round(I * EF)); if wrongCount > 0 and consecutiveCorrect reaches 3, marks mastered!
 * - Correct answer (confident/fast): quality = 5 -> boosts easeFactor slightly and advances SM-2 interval.
 */
export function applyQuestionAnswer(
  prev: QuestionRecord | undefined,
  questionId: string,
  selectedOption: number,
  isCorrect: boolean,
  now = Date.now(),
  explicitQuality?: 0 | 1 | 2 | 3 | 4 | 5
): QuestionRecord {
  const base = prev ?? createEmptyRecord(questionId, now);
  const quality = explicitQuality ?? (isCorrect ? 4 : 1);

  const attempts = base.attempts + 1;
  const correctCount = base.correctCount + (isCorrect ? 1 : 0);
  const wrongCount = base.wrongCount + (isCorrect ? 0 : 1);
  const consecutiveCorrect = isCorrect ? base.consecutiveCorrect + 1 : 0;

  let { easeFactor, intervalDays, repetitions } = base;

  if (quality < 3 || !isCorrect) {
    repetitions = 0;
    intervalDays = 0;
  } else {
    if (repetitions === 0) {
      intervalDays = 1;
    } else if (repetitions === 1) {
      intervalDays = 3;
    } else {
      intervalDays = Math.max(1, Math.round(intervalDays * easeFactor));
    }
    repetitions += 1;
  }

  // Standard SM-2 Ease Factor update formula, clamped >= 1.3
  const efDelta = 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02);
  easeFactor = Math.max(1.3, Number((easeFactor + efDelta).toFixed(2)));

  // Mistake notebook & 3-streak mastery rules:
  // Any wrong answer puts the item in the active mistake notebook and clears mastered.
  // Answering a mistake item right 3 times in a row conquers ("斩题") it!
  let mastered = base.mastered;
  let inMistakeBook = base.inMistakeBook;

  if (!isCorrect) {
    mastered = false;
    inMistakeBook = true;
  } else if (wrongCount > 0) {
    if (consecutiveCorrect >= 3) {
      mastered = true;
      inMistakeBook = false;
    } else {
      inMistakeBook = !mastered;
    }
  }

  // Schedule next review: wrong items are due immediately (now); right items due in intervalDays
  const nextReviewAt = !isCorrect
    ? now
    : now + Math.max(1, intervalDays) * DAY_MS;

  return {
    questionId,
    attempts,
    correctCount,
    wrongCount,
    consecutiveCorrect,
    mastered,
    inMistakeBook,
    lastAnsweredAt: now,
    lastSelectedOption: selectedOption,
    easeFactor,
    intervalDays,
    repetitions,
    nextReviewAt,
  };
}

/**
 * Returns questions currently due for SM-2 review (prioritizing wrong/overdue items).
 */
export function getDueSm2QuestionIds(
  records: Record<string, QuestionRecord>,
  now = Date.now()
): string[] {
  return Object.values(records)
    .filter((rec) => rec.attempts > 0 && (rec.inMistakeBook || rec.nextReviewAt <= now))
    .sort((a, b) => {
      if (a.inMistakeBook !== b.inMistakeBook) {
        return a.inMistakeBook ? -1 : 1;
      }
      if (a.nextReviewAt !== b.nextReviewAt) {
        return a.nextReviewAt - b.nextReviewAt;
      }
      return b.wrongCount - a.wrongCount;
    })
    .map((rec) => rec.questionId);
}

/**
 * Calculates predicted BTT score out of 50 based on exam history, practice accuracy, and coverage.
 */
export function calculateReadinessScore(
  state: AppProgressState,
  allQuestions: BttQuestion[]
): {
  predictedScore: number;
  readinessLabel: 'ready' | 'borderline' | 'building' | 'new';
  practicedCount: number;
  overallAccuracy: number;
} {
  const recordsList = Object.values(state.records).filter((r) => r.attempts > 0);
  const practicedCount = recordsList.length;

  const totalAttempts = recordsList.reduce((acc, r) => acc + r.attempts, 0);
  const totalCorrect = recordsList.reduce((acc, r) => acc + r.correctCount, 0);
  const overallAccuracy = totalAttempts > 0 ? totalCorrect / totalAttempts : 0;

  // Recent mock exams (last 3) carry heavy predictive weight
  const recentExams = state.examHistory.slice(0, 3);
  const avgExamScore =
    recentExams.length > 0
      ? recentExams.reduce((sum, e) => sum + (e.score / Math.max(1, e.total)) * 50, 0) /
        recentExams.length
      : null;

  if (practicedCount === 0 && recentExams.length === 0) {
    return {
      predictedScore: 0,
      readinessLabel: 'new',
      practicedCount: 0,
      overallAccuracy: 0,
    };
  }

  const totalPool = Math.max(1, allQuestions.length);
  const coverageRatio = Math.min(1, practicedCount / Math.min(250, totalPool));

  // Blend baseline prior (34/50 for untrained) with observed accuracy as coverage grows
  const practiceEstimate = 34 * (1 - coverageRatio) + overallAccuracy * 50 * coverageRatio;

  const rawPredicted =
    avgExamScore !== null
      ? avgExamScore * 0.65 + practiceEstimate * 0.35
      : practiceEstimate;

  const predictedScore = Math.max(0, Math.min(50, Math.round(rawPredicted)));

  let readinessLabel: 'ready' | 'borderline' | 'building' | 'new' = 'building';
  if (predictedScore >= 46 && (practicedCount >= 80 || recentExams.some((e) => e.passed))) {
    readinessLabel = 'ready';
  } else if (predictedScore >= 43) {
    readinessLabel = 'borderline';
  }

  return {
    predictedScore,
    readinessLabel,
    practicedCount,
    overallAccuracy,
  };
}

/**
 * Formats local YYYY-MM-DD string.
 */
export function toDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Calculates consecutive daily study streak up to today/yesterday.
 */
export function calculateStudyStreak(studyDays: string[], today = new Date()): number {
  if (studyDays.length === 0) return 0;
  const set = new Set(studyDays);
  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  // If user hasn't studied yet today, check if they studied yesterday to keep streak alive
  if (!set.has(toDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!set.has(toDateKey(cursor))) {
      return 0;
    }
  }

  let streak = 0;
  while (set.has(toDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

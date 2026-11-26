import { describe, expect, it } from 'vitest';
import { CATEGORIES } from '../src/data/categories';
import { sanitizeImportedState, createDefaultState } from '../src/store/AppContext';
import { generateExamQuestions } from '../src/store/examGenerator';
import { curateGolden120Questions, HIGH_RISK_35_VISUAL_IDS } from '../src/store/golden120';
import {
  applyQuestionAnswer,
  calculateReadinessScore,
  calculateStudyStreak,
  DAY_MS,
  getDueSm2QuestionIds,
} from '../src/store/sm2';
import type { BttQuestion } from '../src/types/schema';

function makeMockQuestions(countPerCategory = 15): BttQuestion[] {
  const list: BttQuestion[] = [];
  CATEGORIES.forEach((cat, cIdx) => {
    for (let i = 1; i <= countPerCategory; i++) {
      list.push({
        id: `${cat.code}-${String(i).padStart(3, '0')}`,
        category: cat.id,
        stem: {
          en: `Question ${i} in ${cat.code} within 6 metres?`,
          zh: `${cat.code} 第 ${i} 题 6米内规则？`,
        },
        options: [
          { en: 'Option A', zh: '选项 A' },
          { en: 'Option B', zh: '选项 B' },
          { en: 'Option C', zh: '选项 C' },
        ],
        correctIndex: (i + cIdx) % 3,
        explanation: {
          en: 'Official explanation',
          zh: '官方解析',
        },
        cnDriverTrap:
          i % 2 === 0
            ? { en: 'CN trap warning', zh: '老司机防坑提示' }
            : undefined,
        visualId: i === 1 ? HIGH_RISK_35_VISUAL_IDS[cIdx] : undefined,
        difficulty: ((i % 3) + 1) as 1 | 2 | 3,
        tags: i % 3 === 0 ? ['exam-recall'] : ['core'],
      });
    }
  });
  return list;
}

describe('SM-2 Spaced Repetition & 3-Streak Mistake Mastery Engine', () => {
  it('enrolls wrong answers into Mistake Book and schedules immediate review', () => {
    const now = 1_700_000_000_000;
    const rec = applyQuestionAnswer(undefined, 'MSP-001', 2, false, now);

    expect(rec.attempts).toBe(1);
    expect(rec.wrongCount).toBe(1);
    expect(rec.consecutiveCorrect).toBe(0);
    expect(rec.inMistakeBook).toBe(true);
    expect(rec.mastered).toBe(false);
    expect(rec.intervalDays).toBe(0);
    expect(rec.nextReviewAt).toBe(now);
  });

  it('graduates a mistake item to Mastered after 3 consecutive correct answers', () => {
    const now = 1_700_000_000_000;
    let rec = applyQuestionAnswer(undefined, 'JRR-001', 0, false, now);
    expect(rec.inMistakeBook).toBe(true);

    rec = applyQuestionAnswer(rec, 'JRR-001', 1, true, now + 1000);
    expect(rec.consecutiveCorrect).toBe(1);
    expect(rec.inMistakeBook).toBe(true);
    expect(rec.intervalDays).toBe(1);

    rec = applyQuestionAnswer(rec, 'JRR-001', 1, true, now + DAY_MS);
    expect(rec.consecutiveCorrect).toBe(2);
    expect(rec.inMistakeBook).toBe(true);
    expect(rec.intervalDays).toBe(3);

    rec = applyQuestionAnswer(rec, 'JRR-001', 1, true, now + 4 * DAY_MS);
    expect(rec.consecutiveCorrect).toBe(3);
    expect(rec.mastered).toBe(true);
    expect(rec.inMistakeBook).toBe(false);
    expect(rec.intervalDays).toBe(6);
  });

  it('prioritizes active mistakes and due cards in SM-2 due queue', () => {
    const now = 1_700_000_000_000;
    const wrongRec = applyQuestionAnswer(undefined, 'Q-WRONG', 0, false, now);
    const futureRec = applyQuestionAnswer(undefined, 'Q-FUTURE', 1, true, now);
    const overdueRec = {
      ...applyQuestionAnswer(undefined, 'Q-OVERDUE', 1, true, now - 5 * DAY_MS),
      nextReviewAt: now - 1000,
    };

    const due = getDueSm2QuestionIds(
      {
        'Q-WRONG': wrongRec,
        'Q-FUTURE': futureRec,
        'Q-OVERDUE': overdueRec,
      },
      now
    );

    expect(due).toEqual(['Q-WRONG', 'Q-OVERDUE']);
  });

  it('computes daily streak and readiness score accurately', () => {
    const streak = calculateStudyStreak(
      ['2026-11-24', '2026-11-25', '2026-11-26'],
      new Date(2026, 10, 26)
    );
    expect(streak).toBe(3);

    const mockPool = makeMockQuestions(10);
    const state = createDefaultState();
    expect(calculateReadinessScore(state, mockPool).readinessLabel).toBe('new');
  });

  it('sanitizes imported JSON state safely', () => {
    expect(sanitizeImportedState(null)).toBeNull();
    const restored = sanitizeImportedState({
      langMode: 'en',
      theme: 'dark',
      bookmarks: ['MSP-001', 123],
    });
    expect(restored?.langMode).toBe('en');
    expect(restored?.theme).toBe('dark');
    expect(restored?.bookmarks).toEqual(['MSP-001']);
  });
});

describe('Mock Exam Generator & Golden 120 Curator', () => {
  const pool = makeMockQuestions(15); // 150 mock questions across 10 categories

  it('generates deterministic 50-question Benchmark Papers with minimal overlap', () => {
    const p1a = generateExamQuestions(pool, 'benchmark-1');
    const p1b = generateExamQuestions(pool, 'benchmark-1');
    const p2 = generateExamQuestions(pool, 'benchmark-2');

    expect(p1a).toHaveLength(50);
    expect(p1a.map((q) => q.id)).toEqual(p1b.map((q) => q.id));
    expect(p1a.map((q) => q.id)).not.toEqual(p2.map((q) => q.id));
  });

  it('curates 120 unique high-yield archetype questions deterministically', () => {
    const g1 = curateGolden120Questions(pool, 120);
    const g2 = curateGolden120Questions(pool, 120);

    expect(g1).toHaveLength(120);
    expect(new Set(g1.map((q) => q.id)).size).toBe(120);
    expect(g1.map((q) => q.id)).toEqual(g2.map((q) => q.id));
  });
});

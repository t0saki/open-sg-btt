import { CATEGORIES } from '../data/categories';
import type { BttQuestion, CategoryId, LocalizedText } from '../types/schema';
import type { ExamPaperMode, QuestionRecord } from './types';

export const BTT_EXAM_QUESTION_COUNT = 50;
export const BTT_EXAM_DURATION_SECONDS = 50 * 60; // 50 minutes
export const BTT_EXAM_PASS_SCORE = 45; // 45/50 = 90%

/**
 * Deterministic Mulberry32 PRNG for reproducible Benchmark Papers #1–#10.
 */
export function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleWithRng<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function isExamRecallQuestion(q: BttQuestion): boolean {
  return (
    q.id.startsWith('HYR-') ||
    q.tags.some((t) => t === 'exam-recall' || t === 'high-yield')
  );
}

export function getExamPaperTitle(mode: ExamPaperMode): LocalizedText {
  if (mode === 'random') {
    return {
      en: 'Official Syllabus Stratified Random Paper',
      zh: '全真考纲权重随机模拟卷',
    };
  }
  if (mode === 'exam-recall-paper') {
    return {
      en: 'Real-Exam Recall & Wording Traps Paper',
      zh: '考场高频真题还原精选卷',
    };
  }
  if (mode === 'cn-trap-killer') {
    return {
      en: 'CN-Driver Killer Trap Special Exam',
      zh: '中国老司机防坑地狱专场卷',
    };
  }
  if (mode === 'weakness-drill') {
    return {
      en: 'Targeted Mistakes & Unseen Weakness Paper',
      zh: '错题与薄弱项精准强化卷',
    };
  }
  const num = mode.replace('benchmark-', '');
  return {
    en: `Benchmark Standard Paper #${num}`,
    zh: `标准基准押题卷 第 ${num} 套`,
  };
}

/**
 * Generates an authentic 50-question Singapore BTT mock exam paper.
 */
export function generateExamQuestions(
  allQuestions: BttQuestion[],
  mode: ExamPaperMode,
  records: Record<string, QuestionRecord> = {},
  targetCount = BTT_EXAM_QUESTION_COUNT
): BttQuestion[] {
  if (allQuestions.length === 0) return [];
  const desired = Math.min(targetCount, allQuestions.length);

  // 1. Fixed Benchmark Papers #1..#10: deterministic stratified partition so papers have minimal overlap
  if (mode.startsWith('benchmark-')) {
    const paperNum = Math.max(1, parseInt(mode.replace('benchmark-', ''), 10) || 1);
    const rng = createSeededRng(20260000 + paperNum * 7919);

    const byCategory = new Map<CategoryId, BttQuestion[]>();
    for (const cat of CATEGORIES) {
      const catList = allQuestions
        .filter((q) => q.category === cat.id)
        .sort((a, b) => a.id.localeCompare(b.id));
      byCategory.set(cat.id, catList);
    }

    const pickedIds = new Set<string>();
    const picked: BttQuestion[] = [];

    for (const cat of CATEGORIES) {
      const list = byCategory.get(cat.id) ?? [];
      if (list.length === 0) continue;
      const quota = cat.examWeight;
      const startOffset = ((paperNum - 1) * quota) % list.length;
      for (let k = 0; k < quota && k < list.length; k++) {
        const candidate = list[(startOffset + k) % list.length];
        if (!pickedIds.has(candidate.id)) {
          pickedIds.add(candidate.id);
          picked.push(candidate);
        }
      }
    }

    if (picked.length < desired) {
      const remaining = shuffleWithRng(
        allQuestions.filter((q) => !pickedIds.has(q.id)),
        rng
      );
      for (const q of remaining) {
        if (picked.length >= desired) break;
        pickedIds.add(q.id);
        picked.push(q);
      }
    }

    return shuffleWithRng(picked.slice(0, desired), rng);
  }

  // 2. Real-Exam Recall High-Yield Paper
  if (mode === 'exam-recall-paper') {
    const recallPool = shuffleWithRng(allQuestions.filter(isExamRecallQuestion));
    const fallbackPool = shuffleWithRng(allQuestions.filter((q) => !isExamRecallQuestion(q)));
    const combined = [...recallPool, ...fallbackPool].slice(0, desired);
    return shuffleWithRng(combined);
  }

  // 3. CN-Driver Killer Trap Exam: prioritize cn-to-sg-special-traps + cnDriverTrap + difficulty 3
  if (mode === 'cn-trap-killer') {
    const tier1 = shuffleWithRng(
      allQuestions.filter((q) => q.category === 'cn-to-sg-special-traps')
    );
    const tier2 = shuffleWithRng(
      allQuestions.filter(
        (q) => q.category !== 'cn-to-sg-special-traps' && Boolean(q.cnDriverTrap)
      )
    );
    const tier3 = shuffleWithRng(
      allQuestions.filter(
        (q) =>
          q.category !== 'cn-to-sg-special-traps' &&
          !q.cnDriverTrap &&
          q.difficulty === 3
      )
    );
    const tier4 = shuffleWithRng(allQuestions);

    const pickedIds = new Set<string>();
    const picked: BttQuestion[] = [];

    for (const q of tier1.slice(0, 22)) {
      pickedIds.add(q.id);
      picked.push(q);
    }
    for (const list of [tier2, tier3, tier4]) {
      for (const q of list) {
        if (picked.length >= desired) break;
        if (!pickedIds.has(q.id)) {
          pickedIds.add(q.id);
          picked.push(q);
        }
      }
    }

    return shuffleWithRng(picked.slice(0, desired));
  }

  // 4. Targeted Weakness & Unseen Drill Exam
  if (mode === 'weakness-drill') {
    const activeMistakes = shuffleWithRng(
      allQuestions.filter((q) => records[q.id]?.inMistakeBook)
    );
    const pastMistakes = shuffleWithRng(
      allQuestions.filter(
        (q) => !records[q.id]?.inMistakeBook && (records[q.id]?.wrongCount ?? 0) > 0
      )
    );
    const unseenHard = shuffleWithRng(
      allQuestions.filter((q) => !records[q.id] && q.difficulty >= 2)
    );
    const unseenRest = shuffleWithRng(allQuestions.filter((q) => !records[q.id]));
    const fallback = shuffleWithRng(allQuestions);

    const pickedIds = new Set<string>();
    const picked: BttQuestion[] = [];
    for (const pool of [activeMistakes, pastMistakes, unseenHard, unseenRest, fallback]) {
      for (const q of pool) {
        if (picked.length >= desired) break;
        if (!pickedIds.has(q.id)) {
          pickedIds.add(q.id);
          picked.push(q);
        }
      }
    }
    return shuffleWithRng(picked.slice(0, desired));
  }

  // 5. Default: Stratified Syllabus-Weighted Random Paper across all 10 categories
  const pickedIds = new Set<string>();
  const picked: BttQuestion[] = [];

  for (const cat of CATEGORIES) {
    const pool = shuffleWithRng(allQuestions.filter((q) => q.category === cat.id));
    for (const q of pool.slice(0, cat.examWeight)) {
      pickedIds.add(q.id);
      picked.push(q);
    }
  }

  if (picked.length < desired) {
    const remaining = shuffleWithRng(allQuestions.filter((q) => !pickedIds.has(q.id)));
    for (const q of remaining) {
      if (picked.length >= desired) break;
      pickedIds.add(q.id);
      picked.push(q);
    }
  }

  return shuffleWithRng(picked.slice(0, desired));
}

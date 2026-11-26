import { CATEGORIES, CATEGORY_MAP } from './categories';
import { RULES_AND_SIGNS_QUESTIONS } from './questions/rules-and-signs';
import { DRIVING_AND_TRAPS_QUESTIONS } from './questions/driving-and-traps';
import { HARVESTED_HIGH_YIELD_QUESTIONS } from './questions/harvested-high-yield';
import { VISUAL_CATALOG, VISUAL_MAP } from '../visuals/catalog';
import type { BttQuestion, CategoryId } from '../types/schema';

export { CATEGORIES, CATEGORY_MAP, VISUAL_CATALOG, VISUAL_MAP };

export const ALL_QUESTIONS: BttQuestion[] = [
  ...RULES_AND_SIGNS_QUESTIONS,
  ...DRIVING_AND_TRAPS_QUESTIONS,
  ...HARVESTED_HIGH_YIELD_QUESTIONS,
];

export const QUESTION_MAP: Record<string, BttQuestion> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

export const QUESTIONS_BY_CATEGORY: Record<CategoryId, BttQuestion[]> = (() => {
  const grouped = Object.fromEntries(
    CATEGORIES.map((c) => [c.id, [] as BttQuestion[]])
  ) as Record<CategoryId, BttQuestion[]>;

  for (const q of ALL_QUESTIONS) {
    if (grouped[q.category]) {
      grouped[q.category].push(q);
    }
  }
  return grouped;
})();

export const QUESTIONS_BY_VISUAL_ID: Record<string, BttQuestion[]> = (() => {
  const map: Record<string, BttQuestion[]> = {};
  for (const q of ALL_QUESTIONS) {
    if (q.visualId) {
      if (!map[q.visualId]) map[q.visualId] = [];
      map[q.visualId].push(q);
    }
  }
  return map;
})();

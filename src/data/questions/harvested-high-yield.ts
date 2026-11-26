import type { BttQuestion } from '../../types/schema';
import { SPF_OFFICIAL_SIGNALS_LANES_QUESTIONS } from './part3/spf-official-signals-lanes';
import { SPF_OFFICIAL_HAZARDS_FLOODS_NIGHT_QUESTIONS } from './part3/spf-official-hazards-floods-night';
import { VISUAL_SIGNS_JUNCTIONS_RECALL_QUESTIONS } from './part3/visual-signs-junctions-recall';
import { LAWS_MECHANICS_CONVERSION_TRAPS_QUESTIONS } from './part3/laws-mechanics-conversion-traps';

/**
 * Authentic Singapore BTT High-Yield Real-Exam Edge Cases & Official SPF Practice Questions
 * (`HYR-001` .. `HYR-180`, 180 curated bilingual questions).
 *
 * Grounded in:
 * - Official Singapore Police Force (SPF) online BTT practice sets (`police.gov.sg` / FormSG)
 * - Official SPF *Basic Theory of Driving (BTD)* English & Chinese handbooks (`bt-eng-2126` / `bt-chi-101024`)
 * - Public Singapore BTT benchmark papers (Papers 1–6) & candidate exam recalls (`docs/harvested-exam-insights.md`)
 * - Cross-checked 100% against 2025/2026 Singapore statutes in `docs/official-facts-sheet.md`
 */
export const HARVESTED_HIGH_YIELD_QUESTIONS: BttQuestion[] = [
  ...SPF_OFFICIAL_SIGNALS_LANES_QUESTIONS,
  ...SPF_OFFICIAL_HAZARDS_FLOODS_NIGHT_QUESTIONS,
  ...VISUAL_SIGNS_JUNCTIONS_RECALL_QUESTIONS,
  ...LAWS_MECHANICS_CONVERSION_TRAPS_QUESTIONS,
];

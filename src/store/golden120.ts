import { CATEGORIES } from '../data/categories';
import type { BttQuestion, CategoryId } from '../types/schema';
import { isExamRecallQuestion } from './examGenerator';

export const GOLDEN_ARCHETYPE_COUNT = 120;

/**
 * 35 High-Risk / Confusable Singapore Signs, Markings, LHT Scenarios & Hand Signals
 * (skips obvious universal signs so 2-5h crammers focus strictly on exam-deciding visuals).
 */
export const HIGH_RISK_35_VISUAL_IDS: readonly string[] = [
  // Mandatory & Roundabout
  'sign-give-way',
  'sign-keep-left',
  'sign-split-way',
  'sign-mini-roundabout',
  'sign-roundabout-ahead',
  // Prohibitory & U-Turn / Waiting vs Stopping
  'sign-no-u-turn',
  'sign-u-turn-allowed',
  'sign-no-waiting',
  'sign-no-stopping',
  'sign-no-overtaking',
  'sign-height-limit-4-5m',
  // SG-Unique Zones, Expressway & Warning
  'sign-silver-zone',
  'sign-school-zone',
  'sign-erp-gantry',
  'sign-expressway-start',
  'sign-rain-shelter-motorcyclists',
  'sign-amber-beacon',
  'sign-steep-descent',
  'sign-slippery-road',
  'sign-road-hump',
  // Road Markings & Bus Lanes
  'marking-single-yellow-line',
  'marking-double-yellow-line',
  'marking-single-zig-zag-yellow',
  'marking-white-zig-zag-crossing',
  'marking-yellow-box-junction',
  'marking-bus-lane-normal',
  'marking-bus-lane-fullday',
  'marking-double-continuous-white',
  'marking-chevron-diverge',
  // Left-Hand Traffic Scenarios
  'scenario-roundabout-clockwise',
  'scenario-red-light-no-left-turn',
  'scenario-slip-road-filter-left',
  // Traffic Police & RHD Driver Right-Arm Signals
  'signal-police-stop-front-and-behind',
  'signal-driver-slow-down-stop',
  'signal-driver-turn-right',
];

const NUMBER_TRAP_REGEX =
  /\b(3|6|9|12|13|16|20|24|30|35|40|45|50|60|70|80|90|1\.35|1\.5|1\.6|4\.5|7:30|11:00)\b/;

function scoreArchetypeValue(q: BttQuestion): number {
  let score = 0;
  if (q.category === 'cn-to-sg-special-traps') score += 45;
  if (q.cnDriverTrap) score += 35;
  if (isExamRecallQuestion(q)) score += 30;
  if (q.visualId) {
    score += HIGH_RISK_35_VISUAL_IDS.includes(q.visualId) ? 28 : 18;
  }
  if (NUMBER_TRAP_REGEX.test(q.stem.en) || q.options.some((o) => NUMBER_TRAP_REGEX.test(o.en))) {
    score += 20;
  }
  if (q.difficulty === 3) score += 18;
  else if (q.difficulty === 2) score += 10;
  return score;
}

/**
 * Deterministically curates 120 non-redundant, high-trap core archetype questions
 * across all 10 syllabus categories (zero trivial common-sense filler).
 */
export function curateGolden120Questions(
  allQuestions: BttQuestion[],
  targetCount = GOLDEN_ARCHETYPE_COUNT
): BttQuestion[] {
  if (allQuestions.length === 0) return [];
  const desired = Math.min(targetCount, allQuestions.length);

  // Target per-category minimums summing to ~100, then fill remaining 20 with highest trap scores
  const categoryQuotas: Record<CategoryId, number> = {
    'cn-to-sg-special-traps': 16,
    'junctions-right-of-way-roundabouts': 14,
    'road-markings-bus-lanes': 13,
    'licences-dips-laws': 13,
    'road-signs-mandatory-prohibitory': 11,
    'road-signs-warning-info': 10,
    'signals-police-driver': 10,
    'keep-left-overtaking-lanes': 10,
    'defensive-driving-hazards': 12,
    'expressways-tunnels-speed': 11,
  };

  const visualUsageCount: Record<string, number> = {};
  const pickedIds = new Set<string>();
  const picked: BttQuestion[] = [];

  const rankedAll = [...allQuestions].sort((a, b) => {
    const diff = scoreArchetypeValue(b) - scoreArchetypeValue(a);
    return diff !== 0 ? diff : a.id.localeCompare(b.id);
  });

  for (const cat of CATEGORIES) {
    const quota = categoryQuotas[cat.id] ?? 10;
    const catCandidates = rankedAll.filter((q) => q.category === cat.id);
    let countForCat = 0;

    for (const q of catCandidates) {
      if (countForCat >= quota || picked.length >= desired) break;
      if (pickedIds.has(q.id)) continue;
      // Avoid picking >2 questions testing the exact same SVG diagram so breadth is maximized
      if (q.visualId && (visualUsageCount[q.visualId] ?? 0) >= 2) continue;

      pickedIds.add(q.id);
      picked.push(q);
      countForCat += 1;
      if (q.visualId) {
        visualUsageCount[q.visualId] = (visualUsageCount[q.visualId] ?? 0) + 1;
      }
    }
  }

  // Fill any remaining slots up to 120 from global highest-scoring unpicked traps
  for (const q of rankedAll) {
    if (picked.length >= desired) break;
    if (!pickedIds.has(q.id)) {
      pickedIds.add(q.id);
      picked.push(q);
    }
  }

  return picked.slice(0, desired);
}

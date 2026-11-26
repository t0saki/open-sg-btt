import { BttQuestion } from '../../types/schema';
import { KEEP_LEFT_OVERTAKING_QUESTIONS } from './part2/keep-left-overtaking-lanes';
import { JUNCTIONS_ROUNDABOUTS_QUESTIONS } from './part2/junctions-right-of-way-roundabouts';
import { EXPRESSWAYS_TUNNELS_SPEED_QUESTIONS } from './part2/expressways-tunnels-speed';
import { DEFENSIVE_DRIVING_HAZARDS_QUESTIONS } from './part2/defensive-driving-hazards';
import { CN_TO_SG_SPECIAL_TRAPS_QUESTIONS } from './part2/cn-to-sg-special-traps';

export const DRIVING_AND_TRAPS_QUESTIONS: BttQuestion[] = [
  ...KEEP_LEFT_OVERTAKING_QUESTIONS,
  ...JUNCTIONS_ROUNDABOUTS_QUESTIONS,
  ...EXPRESSWAYS_TUNNELS_SPEED_QUESTIONS,
  ...DEFENSIVE_DRIVING_HAZARDS_QUESTIONS,
  ...CN_TO_SG_SPECIAL_TRAPS_QUESTIONS,
];

import type { CategoryId, LocalizedText } from '../types/schema';

export type LangMode = 'zh' | 'en' | 'bilingual';

export type DangerLevel = 'critical' | 'high' | 'medium';

export interface ConversionChecklistItem {
  id: string;
  label: LocalizedText;
  detail: LocalizedText;
}

export interface ConversionStep {
  id: string;
  stepNumber: number;
  phaseBadge: LocalizedText;
  title: LocalizedText;
  estimatedTime: LocalizedText;
  costEstimate: string;
  summary: LocalizedText;
  keyPoints: LocalizedText[];
  pitfallWarning?: LocalizedText;
  checklistItems: ConversionChecklistItem[];
  officialLinkLabel?: LocalizedText;
  officialUrl?: string;
}

export interface DrivingCentreInfo {
  code: 'CDC' | 'BBDC' | 'SSDC';
  name: LocalizedText;
  region: LocalizedText;
  address: string;
  nearestMrt: LocalizedText;
  accountOpening: LocalizedText;
  eyesightAndPhoto: LocalizedText;
  bttFee: string;
  bookingTip: LocalizedText;
  officialUrl: string;
}

export interface ChinaVsSgComparison {
  id: string;
  dangerLevel: DangerLevel;
  topicTag: LocalizedText;
  title: LocalizedText;
  chinaRule: LocalizedText;
  sgRule: LocalizedText;
  memoryHook: LocalizedText;
  relatedCategory: CategoryId;
  visualId?: string;
}

export type GlossaryDomain =
  | 'road-infra'
  | 'signs-markings'
  | 'manoeuvres'
  | 'licences-laws'
  | 'vehicle-controls'
  | 'hazards-safety';

export interface TermGlossaryItem {
  id: string;
  domain: GlossaryDomain;
  sgEnglish: string;
  sgMandarin: string;
  cnMainland: string;
  pinyinNote?: string;
  examNote: LocalizedText;
}

export interface BtdKeyPoint {
  heading: LocalizedText;
  body: LocalizedText;
  examHighlight?: LocalizedText;
}

export interface BtdChapter {
  chapterNumber: number;
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  practiceCategory: CategoryId;
  examWeightBadge: LocalizedText;
  cnTransferNote: LocalizedText;
  keyPoints: BtdKeyPoint[];
  mustMemorizeNumbers: { label: LocalizedText; value: string }[];
}

export interface CramNumberRow {
  item: LocalizedText;
  sgValue: LocalizedText;
  trapNote: LocalizedText;
}

export interface CramTableSection {
  id: string;
  title: LocalizedText;
  badge: string;
  rows: CramNumberRow[];
}

export interface HandSignalCheatRow {
  actor: 'police' | 'driver';
  gesture: LocalizedText;
  meaning: LocalizedText;
  cnContrast: LocalizedText;
}

export interface InstantFailTrap {
  rank: number;
  trigger: LocalizedText;
  correctReflex: LocalizedText;
}

export interface NightBeforeCramSheetData {
  cramStrategyBanner: LocalizedText;
  tables: CramTableSection[];
  handSignals: HandSignalCheatRow[];
  top20Traps: InstantFailTrap[];
}

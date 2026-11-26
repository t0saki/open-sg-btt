export type LocalizedText = {
  en: string;
  zh: string;
};

export type CategoryId =
  | 'road-signs-mandatory-prohibitory'
  | 'road-signs-warning-info'
  | 'road-markings-bus-lanes'
  | 'signals-police-driver'
  | 'licences-dips-laws'
  | 'keep-left-overtaking-lanes'
  | 'junctions-right-of-way-roundabouts'
  | 'expressways-tunnels-speed'
  | 'defensive-driving-hazards'
  | 'cn-to-sg-special-traps';

export type Difficulty = 1 | 2 | 3;

export interface BttQuestion {
  id: string;
  category: CategoryId;
  stem: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
  cnDriverTrap?: LocalizedText;
  btdReference?: string;
  visualId?: string;
  difficulty: Difficulty;
  tags: string[];
}

export type VisualGroup =
  | 'mandatory-sign'
  | 'prohibitory-sign'
  | 'warning-sign'
  | 'info-expressway-sign'
  | 'zone-supplementary-sign'
  | 'road-marking'
  | 'traffic-scenario'
  | 'hand-signal';

export interface VisualItemMeta {
  id: string;
  group: VisualGroup;
  title: LocalizedText;
  sgTerm?: string;
  cnEquivalent?: string;
  meaning: LocalizedText;
  examTip: LocalizedText;
}

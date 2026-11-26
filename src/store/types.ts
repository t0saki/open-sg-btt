import type { CategoryId, LocalizedText } from '../types/schema';

export type LangMode = 'zh' | 'en' | 'bilingual';
export type ThemeMode = 'light' | 'dark';
export type StudyPlanMode = '2h-cram' | '3d-mastery';

export type NavTab =
  | 'dashboard'
  | 'bootcamp'
  | 'practice'
  | 'exam'
  | 'mistakes'
  | 'signs'
  | 'handbook'
  | 'labs';

export type PracticeFilterMode =
  | 'all'
  | 'golden-120'
  | 'category'
  | 'exam-recall'
  | 'cn-traps'
  | 'visuals'
  | 'hard'
  | 'unseen'
  | 'bookmarks';

export interface PracticeLaunchConfig {
  mode: PracticeFilterMode;
  category?: CategoryId;
  searchQuery?: string;
}

export interface QuestionRecord {
  questionId: string;
  attempts: number;
  correctCount: number;
  wrongCount: number;
  consecutiveCorrect: number;
  mastered: boolean;
  inMistakeBook: boolean;
  lastAnsweredAt: number;
  lastSelectedOption: number;
  // SM-2 Spaced Repetition fields
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  nextReviewAt: number;
}

export type ExamPaperMode =
  | 'random'
  | 'exam-recall-paper'
  | 'cn-trap-killer'
  | 'weakness-drill'
  | `benchmark-${number}`;

export type ExamUiSkin = 'modern' | 'classic-centre';

export interface ExamAttemptRecord {
  id: string;
  paperMode: ExamPaperMode;
  paperTitle: LocalizedText;
  timestamp: number;
  durationSeconds: number;
  score: number;
  total: number;
  passed: boolean;
  uiSkin: ExamUiSkin;
  categoryBreakdown: Partial<Record<CategoryId, { correct: number; total: number }>>;
  questionIds: string[];
  answers: Record<string, number | null>;
  flaggedIds: string[];
}

export interface AppProgressState {
  version: 1;
  langMode: LangMode;
  theme: ThemeMode;
  examDate: string | null;
  studyPlanMode: StudyPlanMode;
  completedPlanSteps: string[];
  records: Record<string, QuestionRecord>;
  bookmarks: string[];
  examHistory: ExamAttemptRecord[];
  studyDays: string[];
  signQuizBestStreak: number;
  signQuizTotalAnswered: number;
}

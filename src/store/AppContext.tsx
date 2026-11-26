import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { applyQuestionAnswer, getDueSm2QuestionIds, toDateKey } from './sm2';
import type {
  AppProgressState,
  ExamAttemptRecord,
  LangMode,
  QuestionRecord,
  StudyPlanMode,
  ThemeMode,
} from './types';

export const STORAGE_KEY = 'open-sg-btt-state-v1';

export function createDefaultState(): AppProgressState {
  return {
    version: 1,
    langMode: 'bilingual',
    theme: 'light',
    examDate: null,
    studyPlanMode: '2h-cram',
    completedPlanSteps: [],
    records: {},
    bookmarks: [],
    examHistory: [],
    studyDays: [],
    signQuizBestStreak: 0,
    signQuizTotalAnswered: 0,
  };
}

export function sanitizeImportedState(raw: unknown): AppProgressState | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Partial<AppProgressState>;
  const defaults = createDefaultState();

  const langMode: LangMode =
    obj.langMode === 'zh' || obj.langMode === 'en' || obj.langMode === 'bilingual'
      ? obj.langMode
      : defaults.langMode;

  const theme: ThemeMode =
    obj.theme === 'dark' || obj.theme === 'light' ? obj.theme : defaults.theme;

  const studyPlanMode: StudyPlanMode =
    obj.studyPlanMode === '2h-cram' || obj.studyPlanMode === '3d-mastery'
      ? obj.studyPlanMode
      : defaults.studyPlanMode;

  const records: Record<string, QuestionRecord> =
    obj.records && typeof obj.records === 'object' ? obj.records : {};

  return {
    version: 1,
    langMode,
    theme,
    examDate: typeof obj.examDate === 'string' || obj.examDate === null ? obj.examDate : null,
    studyPlanMode,
    completedPlanSteps: Array.isArray(obj.completedPlanSteps)
      ? obj.completedPlanSteps.filter((x): x is string => typeof x === 'string')
      : [],
    records,
    bookmarks: Array.isArray(obj.bookmarks)
      ? obj.bookmarks.filter((x): x is string => typeof x === 'string')
      : [],
    examHistory: Array.isArray(obj.examHistory) ? obj.examHistory : [],
    studyDays: Array.isArray(obj.studyDays)
      ? obj.studyDays.filter((x): x is string => typeof x === 'string')
      : [],
    signQuizBestStreak:
      typeof obj.signQuizBestStreak === 'number' ? obj.signQuizBestStreak : 0,
    signQuizTotalAnswered:
      typeof obj.signQuizTotalAnswered === 'number' ? obj.signQuizTotalAnswered : 0,
  };
}

function loadInitialState(): AppProgressState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return createDefaultState();
    const parsed = JSON.parse(saved);
    return sanitizeImportedState(parsed) ?? createDefaultState();
  } catch {
    return createDefaultState();
  }
}

interface AppContextValue {
  state: AppProgressState;
  setLangMode: (mode: LangMode) => void;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  setExamDate: (isoDate: string | null) => void;
  setStudyPlanMode: (mode: StudyPlanMode) => void;
  togglePlanStep: (stepId: string) => void;
  recordAnswer: (
    questionId: string,
    selectedOption: number,
    isCorrect: boolean,
    explicitQuality?: 0 | 1 | 2 | 3 | 4 | 5
  ) => void;
  recordExamAttempt: (
    attempt: ExamAttemptRecord,
    questionOutcomes: Array<{
      questionId: string;
      selectedOption: number;
      isCorrect: boolean;
    }>
  ) => void;
  toggleBookmark: (questionId: string) => void;
  markMistakeMastered: (questionId: string, mastered: boolean) => void;
  recordSignQuizAnswer: (currentStreak: number) => void;
  exportStateJson: () => string;
  importStateJson: (jsonText: string) => { ok: boolean; error?: string };
  resetProgress: () => void;
  dueSm2Ids: string[];
  activeMistakeIds: string[];
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppProgressState>(() => loadInitialState());

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in private browsing
    }
  }, [state]);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  const markStudyToday = useCallback((days: string[]): string[] => {
    const today = toDateKey();
    return days.includes(today) ? days : [...days, today];
  }, []);

  const setLangMode = useCallback((langMode: LangMode) => {
    setState((prev) => ({ ...prev, langMode }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const setTheme = useCallback((theme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const setExamDate = useCallback((examDate: string | null) => {
    setState((prev) => ({ ...prev, examDate }));
  }, []);

  const setStudyPlanMode = useCallback((studyPlanMode: StudyPlanMode) => {
    setState((prev) => ({ ...prev, studyPlanMode }));
  }, []);

  const togglePlanStep = useCallback((stepId: string) => {
    setState((prev) => {
      const exists = prev.completedPlanSteps.includes(stepId);
      const completedPlanSteps = exists
        ? prev.completedPlanSteps.filter((id) => id !== stepId)
        : [...prev.completedPlanSteps, stepId];
      return { ...prev, completedPlanSteps };
    });
  }, []);

  const recordAnswer = useCallback(
    (
      questionId: string,
      selectedOption: number,
      isCorrect: boolean,
      explicitQuality?: 0 | 1 | 2 | 3 | 4 | 5
    ) => {
      const now = Date.now();
      setState((prev) => {
        const updated = applyQuestionAnswer(
          prev.records[questionId],
          questionId,
          selectedOption,
          isCorrect,
          now,
          explicitQuality
        );
        return {
          ...prev,
          records: {
            ...prev.records,
            [questionId]: updated,
          },
          studyDays: markStudyToday(prev.studyDays),
        };
      });
    },
    [markStudyToday]
  );

  const recordExamAttempt = useCallback(
    (
      attempt: ExamAttemptRecord,
      questionOutcomes: Array<{
        questionId: string;
        selectedOption: number;
        isCorrect: boolean;
      }>
    ) => {
      const now = Date.now();
      setState((prev) => {
        const nextRecords = { ...prev.records };
        for (const item of questionOutcomes) {
          nextRecords[item.questionId] = applyQuestionAnswer(
            nextRecords[item.questionId],
            item.questionId,
            item.selectedOption,
            item.isCorrect,
            now
          );
        }
        return {
          ...prev,
          records: nextRecords,
          examHistory: [attempt, ...prev.examHistory].slice(0, 50),
          studyDays: markStudyToday(prev.studyDays),
        };
      });
    },
    [markStudyToday]
  );

  const toggleBookmark = useCallback((questionId: string) => {
    setState((prev) => {
      const exists = prev.bookmarks.includes(questionId);
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((id) => id !== questionId)
          : [questionId, ...prev.bookmarks],
      };
    });
  }, []);

  const markMistakeMastered = useCallback((questionId: string, mastered: boolean) => {
    setState((prev) => {
      const existing = prev.records[questionId];
      if (!existing) return prev;
      return {
        ...prev,
        records: {
          ...prev.records,
          [questionId]: {
            ...existing,
            mastered,
            inMistakeBook: !mastered && existing.wrongCount > 0,
            consecutiveCorrect: mastered ? Math.max(3, existing.consecutiveCorrect) : 0,
          },
        },
      };
    });
  }, []);

  const recordSignQuizAnswer = useCallback(
    (currentStreak: number) => {
      setState((prev) => ({
        ...prev,
        signQuizTotalAnswered: prev.signQuizTotalAnswered + 1,
        signQuizBestStreak: Math.max(prev.signQuizBestStreak, currentStreak),
        studyDays: markStudyToday(prev.studyDays),
      }));
    },
    [markStudyToday]
  );

  const exportStateJson = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importStateJson = useCallback((jsonText: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(jsonText);
      const sanitized = sanitizeImportedState(parsed);
      if (!sanitized) {
        return { ok: false, error: 'Invalid backup file structure.' };
      }
      setState(sanitized);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Invalid JSON syntax.',
      };
    }
  }, []);

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      ...createDefaultState(),
      langMode: prev.langMode,
      theme: prev.theme,
    }));
  }, []);

  const dueSm2Ids = useMemo(() => getDueSm2QuestionIds(state.records), [state.records]);

  const activeMistakeIds = useMemo(
    () =>
      Object.values(state.records)
        .filter((r) => r.inMistakeBook)
        .sort((a, b) => b.wrongCount - a.wrongCount || b.lastAnsweredAt - a.lastAnsweredAt)
        .map((r) => r.questionId),
    [state.records]
  );

  const value = useMemo<AppContextValue>(
    () => ({
      state,
      setLangMode,
      toggleTheme,
      setTheme,
      setExamDate,
      setStudyPlanMode,
      togglePlanStep,
      recordAnswer,
      recordExamAttempt,
      toggleBookmark,
      markMistakeMastered,
      recordSignQuizAnswer,
      exportStateJson,
      importStateJson,
      resetProgress,
      dueSm2Ids,
      activeMistakeIds,
    }),
    [
      state,
      setLangMode,
      toggleTheme,
      setTheme,
      setExamDate,
      setStudyPlanMode,
      togglePlanStep,
      recordAnswer,
      recordExamAttempt,
      toggleBookmark,
      markMistakeMastered,
      recordSignQuizAnswer,
      exportStateJson,
      importStateJson,
      resetProgress,
      dueSm2Ids,
      activeMistakeIds,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useAppStore(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppStore must be used inside <AppProvider>');
  }
  return ctx;
}

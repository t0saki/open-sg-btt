import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Eye,
  Filter,
  Grid,
  Keyboard,
  Search,
  Shuffle,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { QuestionCard } from '../components/QuestionCard';
import { ALL_QUESTIONS, CATEGORIES } from '../data';
import { useAppStore } from '../store/AppContext';
import { isExamRecallQuestion, shuffleWithRng } from '../store/examGenerator';
import { curateGolden120Questions } from '../store/golden120';
import { uiText } from '../store/i18n';
import type { PracticeFilterMode, PracticeLaunchConfig } from '../store/types';
import type { CategoryId } from '../types/schema';

interface PracticePageProps {
  initialConfig?: PracticeLaunchConfig | null;
}

export const PracticePage: React.FC<PracticePageProps> = ({ initialConfig }) => {
  const { state, recordAnswer, toggleBookmark } = useAppStore();
  const { langMode, records, bookmarks } = state;

  const [filterMode, setFilterMode] = useState<PracticeFilterMode>(
    initialConfig?.mode ?? 'all'
  );
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>(
    initialConfig?.category ?? 'road-signs-mandatory-prohibitory'
  );
  const [searchQuery, setSearchQuery] = useState(initialConfig?.searchQuery ?? '');
  const [isShuffled, setIsShuffled] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(1);

  const [currentIndex, setCurrentIndex] = useState(0);
  // Session-local answer state so learners can re-attempt any question freshly in the session
  const [sessionAnswers, setSessionAnswers] = useState<Record<string, number>>({});
  const [peekChinese, setPeekChinese] = useState(false);
  const [showGridDrawer, setShowGridDrawer] = useState(false);

  // Sync external deep-link config
  useEffect(() => {
    if (!initialConfig) return;
    setFilterMode(initialConfig.mode);
    if (initialConfig.category) {
      setSelectedCategory(initialConfig.category);
    }
    setSearchQuery(initialConfig.searchQuery ?? '');
    setCurrentIndex(0);
    setSessionAnswers({});
  }, [initialConfig]);

  const golden120Ids = useMemo(
    () => new Set(curateGolden120Questions(ALL_QUESTIONS, 120).map((q) => q.id)),
    []
  );

  const filteredQuestions = useMemo(() => {
    const qLower = searchQuery.trim().toLowerCase();

    const base = ALL_QUESTIONS.filter((q) => {
      if (filterMode === 'golden-120' && !golden120Ids.has(q.id)) return false;
      if (filterMode === 'category' && q.category !== selectedCategory) return false;
      if (filterMode === 'exam-recall' && !isExamRecallQuestion(q)) return false;
      if (
        filterMode === 'cn-traps' &&
        q.category !== 'cn-to-sg-special-traps' &&
        !q.cnDriverTrap
      ) {
        return false;
      }
      if (filterMode === 'visuals' && !q.visualId) return false;
      if (filterMode === 'hard' && q.difficulty !== 3) return false;
      if (filterMode === 'unseen' && (records[q.id]?.attempts ?? 0) > 0) return false;
      if (filterMode === 'bookmarks' && !bookmarks.includes(q.id)) return false;

      if (qLower) {
        const haystack = [
          q.id,
          q.stem.en,
          q.stem.zh,
          q.explanation.en,
          q.explanation.zh,
          q.cnDriverTrap?.en ?? '',
          q.cnDriverTrap?.zh ?? '',
          q.btdReference ?? '',
          ...q.tags,
          ...q.options.flatMap((o) => [o.en, o.zh]),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(qLower)) return false;
      }

      return true;
    });

    if (!isShuffled) return base;
    // Re-shuffle when shuffleSeed changes
    void shuffleSeed;
    return shuffleWithRng(base);
  }, [
    filterMode,
    golden120Ids,
    selectedCategory,
    searchQuery,
    isShuffled,
    shuffleSeed,
    records,
    bookmarks,
  ]);

  // Keep currentIndex in bounds when filters change
  useEffect(() => {
    setCurrentIndex(0);
    setPeekChinese(false);
  }, [filterMode, selectedCategory, searchQuery, isShuffled, shuffleSeed]);

  const safeIndex = Math.min(
    currentIndex,
    Math.max(0, filteredQuestions.length - 1)
  );
  const activeQuestion = filteredQuestions[safeIndex] ?? null;

  const selectedOption = activeQuestion
    ? sessionAnswers[activeQuestion.id] ?? null
    : null;
  const isSubmitted = selectedOption !== null;

  const handleSelectOption = useCallback(
    (idx: number) => {
      if (!activeQuestion) return;
      if (sessionAnswers[activeQuestion.id] !== undefined) return;
      setSessionAnswers((prev) => ({ ...prev, [activeQuestion.id]: idx }));
      recordAnswer(activeQuestion.id, idx, idx === activeQuestion.correctIndex);
    },
    [activeQuestion, sessionAnswers, recordAnswer]
  );

  const goPrev = useCallback(() => {
    setCurrentIndex((i) => Math.max(0, i - 1));
    setPeekChinese(false);
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((i) => Math.min(Math.max(0, filteredQuestions.length - 1), i + 1));
    setPeekChinese(false);
  }, [filteredQuestions.length]);

  // Keyboard shortcuts: 1-4 options, Enter/ArrowRight next, ArrowLeft prev, B bookmark, L peek CN
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (!activeQuestion) return;

      if (e.key >= '1' && e.key <= '4') {
        const idx = Number(e.key) - 1;
        if (idx < activeQuestion.options.length && !isSubmitted) {
          e.preventDefault();
          handleSelectOption(idx);
        }
      } else if (e.key === 'ArrowRight' || (e.key === 'Enter' && isSubmitted)) {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        toggleBookmark(activeQuestion.id);
      } else if ((e.key === 'l' || e.key === 'L') && langMode === 'en') {
        e.preventDefault();
        setPeekChinese((p) => !p);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeQuestion,
    isSubmitted,
    handleSelectOption,
    goNext,
    goPrev,
    toggleBookmark,
    langMode,
  ]);

  const filterTabs: Array<{
    mode: PracticeFilterMode;
    zh: string;
    en: string;
    icon?: React.FC<{ className?: string }>;
  }> = [
    { mode: 'all', zh: '全部题库', en: 'All Questions' },
    { mode: 'golden-120', zh: '黄金120母题', en: 'Golden 120', icon: Zap },
    { mode: 'category', zh: '按考纲分类', en: 'By Category', icon: Filter },
    { mode: 'exam-recall', zh: '高频真题还原', en: 'Exam Recalls', icon: Award },
    { mode: 'cn-traps', zh: '中国老司机防坑', en: 'CN→SG Traps', icon: AlertTriangle },
    { mode: 'visuals', zh: '路标与场景图题', en: 'Visuals & Signs', icon: Eye },
    { mode: 'hard', zh: '三星高难题', en: 'Hard (★★★)', icon: Sparkles },
    { mode: 'unseen', zh: '未做新题', en: 'Unseen Only' },
    { mode: 'bookmarks', zh: '收藏夹', en: 'Saved', icon: Bookmark },
  ];

  const sessionStats = useMemo(() => {
    let answered = 0;
    let right = 0;
    for (const q of filteredQuestions) {
      const pick = sessionAnswers[q.id];
      if (pick !== undefined) {
        answered += 1;
        if (pick === q.correctIndex) right += 1;
      }
    }
    return { answered, right };
  }, [filteredQuestions, sessionAnswers]);

  return (
    <div className="space-y-5">
      {/* Top Filter & Search Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {filterTabs.map((t) => {
              const Icon = t.icon;
              const active = filterMode === t.mode;
              return (
                <button
                  key={t.mode}
                  type="button"
                  onClick={() => setFilterMode(t.mode)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                    active
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {Icon && <Icon className="h-3.5 w-3.5" />}
                  <span>{langMode === 'en' ? t.en : t.zh}</span>
                </button>
              );
            })}
          </div>

          {/* Shuffle & Grid Buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (!isShuffled) {
                  setIsShuffled(true);
                  setShuffleSeed((s) => s + 1);
                } else {
                  setIsShuffled(false);
                }
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all ${
                isShuffled
                  ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>{langMode === 'en' ? 'Shuffle' : '随机乱序'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowGridDrawer((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Grid className="h-3.5 w-3.5" />
              <span>
                {uiText(
                  langMode,
                  `题号速跳 (${filteredQuestions.length})`,
                  `Jump (${filteredQuestions.length})`
                )}
              </span>
            </button>
          </div>
        </div>

        {/* Category Selector Chips when mode === 'category' */}
        {filterMode === 'category' && (
          <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3.5 dark:border-slate-800">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-bold transition-all ${
                    active
                      ? 'border-red-600 bg-red-600/10 text-red-700 dark:text-red-300'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400'
                  }`}
                >
                  {cat.code} · {langMode === 'en' ? cat.shortTitle.en : cat.shortTitle.zh}
                </button>
              );
            })}
          </div>
        )}

        {/* Search Input + Session Stats */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5 dark:border-slate-800">
          <div className="relative min-w-[240px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={uiText(
                langMode,
                '搜索全库关键字（如：roundabout / 交通圈 / 1.35m / 黄格 / 巴士道 / HYR-001）...',
                'Search keywords (e.g. roundabout, bus lane, zig-zag, 1.35m, demerit)...'
              )}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-8 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-red-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span>
              {uiText(
                langMode,
                `本轮作答 ${sessionStats.answered} 题 · 答对 ${sessionStats.right} 题`,
                `Session: ${sessionStats.right}/${sessionStats.answered} correct`
              )}
            </span>
            {sessionStats.answered > 0 && (
              <button
                type="button"
                onClick={() => setSessionAnswers({})}
                className="text-red-600 hover:underline dark:text-red-400"
              >
                {langMode === 'en' ? 'Clear Session' : '重刷本组'}
              </button>
            )}
          </div>
        </div>

        {/* Collapsible Question Grid Navigator */}
        {showGridDrawer && filteredQuestions.length > 0 && (
          <div className="mt-3.5 max-h-56 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
            <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-12 md:grid-cols-16 lg:grid-cols-20">
              {filteredQuestions.map((q, i) => {
                const sessionPick = sessionAnswers[q.id];
                const rec = records[q.id];
                const isCurrent = i === safeIndex;

                let btnStyle =
                  'bg-white text-slate-600 border-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-800';
                if (sessionPick !== undefined) {
                  btnStyle =
                    sessionPick === q.correctIndex
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-rose-600 text-white border-rose-600';
                } else if (rec?.inMistakeBook) {
                  btnStyle =
                    'bg-rose-500/15 text-rose-700 border-rose-300 dark:text-rose-300 dark:border-rose-800';
                } else if ((rec?.attempts ?? 0) > 0) {
                  btnStyle =
                    'bg-emerald-500/15 text-emerald-700 border-emerald-300 dark:text-emerald-300 dark:border-emerald-800';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setCurrentIndex(i);
                      setShowGridDrawer(false);
                    }}
                    className={`h-8 rounded-lg border text-xs font-bold transition-all ${btnStyle} ${
                      isCurrent ? 'ring-2 ring-red-500 ring-offset-1 dark:ring-offset-slate-950' : ''
                    }`}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Active Question or Empty State */}
      {!activeQuestion ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-base font-bold text-slate-700 dark:text-slate-200">
            {uiText(
              langMode,
              '当前筛选条件下暂无匹配题目',
              'No questions match the current filter or search query.'
            )}
          </p>
          <button
            type="button"
            onClick={() => {
              setFilterMode('all');
              setSearchQuery('');
            }}
            className="mt-4 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700"
          >
            {uiText(langMode, '恢复显示全部题目', 'Show All Questions')}
          </button>
        </div>
      ) : (
        <>
          <QuestionCard
            question={activeQuestion}
            langMode={langMode}
            selectedOption={selectedOption}
            isSubmitted={isSubmitted}
            onSelectOption={handleSelectOption}
            isBookmarked={bookmarks.includes(activeQuestion.id)}
            onToggleBookmark={() => toggleBookmark(activeQuestion.id)}
            record={records[activeQuestion.id]}
            peekChinese={peekChinese}
            onTogglePeekChinese={() => setPeekChinese((v) => !v)}
            indexBadge={`${safeIndex + 1} / ${filteredQuestions.length}`}
          />

          {/* Bottom Navigation & Keyboard Hints */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              disabled={safeIndex === 0}
              onClick={goPrev}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>{uiText(langMode, '上一题', 'Previous')}</span>
            </button>

            <div className="hidden md:flex items-center gap-2 text-[11px] font-medium text-slate-400">
              <Keyboard className="h-3.5 w-3.5" />
              <span>
                {langMode === 'en'
                  ? 'Shortcuts: [1-3] Answer · [Enter / →] Next · [←] Prev · [B] Save · [L] Peek CN'
                  : '快捷键：[1-3] 选答案 · [Enter / →] 下一题 · [←] 上一题 · [B] 收藏 · [L] 英文模式偷看中文'}
              </span>
            </div>

            <button
              type="button"
              disabled={safeIndex >= filteredQuestions.length - 1}
              onClick={goNext}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-red-600 disabled:opacity-40 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-red-600 dark:hover:text-white transition-colors"
            >
              <span>{uiText(langMode, '下一题', 'Next Question')}</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

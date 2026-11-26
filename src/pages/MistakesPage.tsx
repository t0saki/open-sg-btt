import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  Brain,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { QuestionCard } from '../components/QuestionCard';
import { CATEGORIES, QUESTION_MAP } from '../data';
import { useAppStore } from '../store/AppContext';
import { uiText } from '../store/i18n';
import type { BttQuestion, CategoryId } from '../types/schema';

type MistakeTab = 'sm2' | 'mistakes' | 'bookmarks' | 'mastered';

export const MistakesPage: React.FC = () => {
  const {
    state,
    dueSm2Ids,
    activeMistakeIds,
    recordAnswer,
    toggleBookmark,
    markMistakeMastered,
  } = useAppStore();
  const { langMode, records, bookmarks } = state;

  const [activeTab, setActiveTab] = useState<MistakeTab>(() =>
    activeMistakeIds.length > 0 ? 'mistakes' : 'sm2'
  );
  const [categoryFilter, setCategoryFilter] = useState<CategoryId | 'all'>('all');

  // Interactive drill queue state (snapshot IDs when starting a review drill so items don't jump mid-card)
  const [drillQueueIds, setDrillQueueIds] = useState<string[] | null>(null);
  const [drillIndex, setDrillIndex] = useState(0);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [peekChinese, setPeekChinese] = useState(false);

  const masteredIds = useMemo(
    () =>
      Object.values(records)
        .filter((r) => r.mastered)
        .sort((a, b) => b.lastAnsweredAt - a.lastAnsweredAt)
        .map((r) => r.questionId),
    [records]
  );

  const currentPoolQuestions = useMemo(() => {
    const rawIds =
      activeTab === 'sm2'
        ? dueSm2Ids
        : activeTab === 'mistakes'
        ? activeMistakeIds
        : activeTab === 'bookmarks'
        ? bookmarks
        : masteredIds;

    return rawIds
      .map((id) => QUESTION_MAP[id])
      .filter((q): q is BttQuestion => {
        if (!q) return false;
        if (categoryFilter !== 'all' && q.category !== categoryFilter) return false;
        return true;
      });
  }, [activeTab, dueSm2Ids, activeMistakeIds, bookmarks, masteredIds, categoryFilter]);

  const startInteractiveDrill = (questions: BttQuestion[]) => {
    if (questions.length === 0) return;
    setDrillQueueIds(questions.map((q) => q.id));
    setDrillIndex(0);
    setDrillAnswers({});
    setPeekChinese(false);
  };

  const exitDrill = () => {
    setDrillQueueIds(null);
    setDrillAnswers({});
  };

  // ==================== INTERACTIVE DRILL VIEW ====================
  if (drillQueueIds && drillQueueIds.length > 0) {
    const safeIdx = Math.min(drillIndex, drillQueueIds.length - 1);
    const qId = drillQueueIds[safeIdx];
    const question = QUESTION_MAP[qId];
    const rec = records[qId];
    const picked = drillAnswers[qId] ?? null;
    const isSubmitted = picked !== null;

    if (!question) {
      exitDrill();
      return null;
    }

    const handlePick = (idx: number) => {
      if (isSubmitted) return;
      setDrillAnswers((prev) => ({ ...prev, [qId]: idx }));
      recordAnswer(qId, idx, idx === question.correctIndex);
    };

    const handleBoostEasy = () => {
      // Optional SM-2 quality=5 boost on already-correct card
      recordAnswer(qId, question.correctIndex, true, 5);
      if (safeIdx < drillQueueIds.length - 1) {
        setDrillIndex((i) => i + 1);
        setPeekChinese(false);
      } else {
        exitDrill();
      }
    };

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2.5">
            <Brain className="h-5 w-5 text-red-600" />
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {uiText(
                  langMode,
                  `沉浸斩题复习中 (${safeIdx + 1} / ${drillQueueIds.length})`,
                  `Focused Mastery Drill (${safeIdx + 1} / ${drillQueueIds.length})`
                )}
              </h2>
              {rec && (
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  SM-2 EF: {rec.easeFactor.toFixed(2)} ·{' '}
                  {uiText(
                    langMode,
                    `当前间隔 ${rec.intervalDays} 天 · 连对进度 ${Math.min(3, rec.consecutiveCorrect)}/3`,
                    `Interval ${rec.intervalDays}d · 3-Streak ${Math.min(3, rec.consecutiveCorrect)}/3`
                  )}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={exitDrill}
            className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
          >
            {uiText(langMode, '退出本轮返回列表', 'Exit Drill')}
          </button>
        </div>

        <QuestionCard
          question={question}
          langMode={langMode}
          selectedOption={picked}
          isSubmitted={isSubmitted}
          onSelectOption={handlePick}
          isBookmarked={bookmarks.includes(question.id)}
          onToggleBookmark={() => toggleBookmark(question.id)}
          record={rec}
          peekChinese={peekChinese}
          onTogglePeekChinese={() => setPeekChinese((p) => !p)}
          indexBadge={`${safeIdx + 1} / ${drillQueueIds.length}`}
        />

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            disabled={safeIdx === 0}
            onClick={() => {
              setDrillIndex((i) => Math.max(0, i - 1));
              setPeekChinese(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>{uiText(langMode, '上一题', 'Previous')}</span>
          </button>

          <div className="flex items-center gap-2">
            {isSubmitted && picked === question.correctIndex && (
              <button
                type="button"
                onClick={handleBoostEasy}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-extrabold text-emerald-700 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{uiText(langMode, '完全秒懂·拉长SM-2间隔', 'Easy · Boost SM-2')}</span>
              </button>
            )}

            {safeIdx < drillQueueIds.length - 1 ? (
              <button
                type="button"
                onClick={() => {
                  setDrillIndex((i) => i + 1);
                  setPeekChinese(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-red-700"
              >
                <span>{uiText(langMode, '下一题', 'Next Card')}</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={exitDrill}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-emerald-700"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{uiText(langMode, '完成本轮复习！', 'Finish Session!')}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ==================== MAIN MISTAKE & SM-2 HUB ====================
  const tabs: Array<{
    id: MistakeTab;
    zh: string;
    en: string;
    count: number;
    icon: React.FC<{ className?: string }>;
  }> = [
    {
      id: 'mistakes',
      zh: '待斩错题本',
      en: 'Active Mistakes',
      count: activeMistakeIds.length,
      icon: Flame,
    },
    {
      id: 'sm2',
      zh: '今日SM-2记忆队列',
      en: 'SM-2 Due Queue',
      count: dueSm2Ids.length,
      icon: Brain,
    },
    {
      id: 'bookmarks',
      zh: '重点收藏夹',
      en: 'Bookmarks',
      count: bookmarks.length,
      icon: Bookmark,
    },
    {
      id: 'mastered',
      zh: '已三连对斩题',
      en: 'Mastered (3/3)',
      count: masteredIds.length,
      icon: Trophy,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header & 3-Streak Rules Card */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-black text-slate-900 dark:text-white sm:text-2xl">
              {uiText(
                langMode,
                '智能错题本 · 艾宾浩斯 SM-2 记忆引擎',
                'Smart Mistake Notebook & SM-2 Spaced Repetition'
              )}
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400 sm:text-sm">
              {langMode === 'en'
                ? 'Every wrong answer from Practice or Mock Exams lands here automatically. Answer a missed question right 3 times in a row ("3-Streak Mastery") to conquer it!'
                : '分类刷题与全真模考中的所有错题均自动汇总于此。采用「三连对斩题法 + SuperMemo SM-2 记忆曲线」：同一道错题连续答对 3 次自动斩题移入已掌握归档！'}
            </p>
          </div>

          {currentPoolQuestions.length > 0 && (
            <button
              type="button"
              onClick={() => startInteractiveDrill(currentPoolQuestions)}
              className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-extrabold text-white shadow-sm shadow-red-600/20 hover:bg-red-700 transition-all"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>
                {uiText(
                  langMode,
                  `一键连刷当前列表 (${currentPoolQuestions.length}题)`,
                  `Start Interactive Drill (${currentPoolQuestions.length})`
                )}
              </span>
            </button>
          )}
        </div>

        {/* 4 Tabs */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setCategoryFilter('all');
                }}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-all ${
                  active
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{langMode === 'en' ? tab.en : tab.zh}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                    active
                      ? 'bg-red-600 text-white'
                      : 'bg-white text-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Category Sub-filter */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
              categoryFilter === 'all'
                ? 'bg-red-600/10 text-red-700 dark:text-red-300'
                : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
            }`}
          >
            {langMode === 'en' ? 'All Categories' : '全部分类'}
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryFilter(cat.id)}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                categoryFilter === cat.id
                  ? 'bg-red-600/10 text-red-700 dark:text-red-300'
                  : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              {cat.code} · {langMode === 'en' ? cat.shortTitle.en : cat.shortTitle.zh}
            </button>
          ))}
        </div>
      </section>

      {/* Question Cards List */}
      {currentPoolQuestions.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900">
          <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
          <h3 className="mt-3 text-base font-extrabold text-slate-900 dark:text-white">
            {activeTab === 'mistakes'
              ? uiText(langMode, '当前错题本已清零！', 'Zero active mistakes — clean slate!')
              : activeTab === 'sm2'
              ? uiText(
                  langMode,
                  '今日待复习记忆卡已全部清空！',
                  'All SM-2 cards due today are complete!'
                )
              : uiText(langMode, '该列表暂无题目记录', 'No questions in this list yet.')}
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {uiText(
              langMode,
              '去「分类刷题」或「全真模考」继续挑战，遇到任何答错的题会自动收进这里。',
              'Head to Practice Arena or Mock Exam — any missed questions will automatically appear here.'
            )}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {currentPoolQuestions.slice(0, 40).map((q, idx) => {
            const rec = records[q.id];
            return (
              <div key={q.id} className="space-y-2">
                <QuestionCard
                  question={q}
                  langMode={langMode}
                  selectedOption={rec?.lastSelectedOption ?? q.correctIndex}
                  isSubmitted={true}
                  isBookmarked={bookmarks.includes(q.id)}
                  onToggleBookmark={() => toggleBookmark(q.id)}
                  record={rec}
                  indexBadge={`#${idx + 1}`}
                />
                {rec && rec.wrongCount > 0 && (
                  <div className="flex justify-end px-1">
                    {!rec.mastered ? (
                      <button
                        type="button"
                        onClick={() => markMistakeMastered(q.id, true)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300"
                      >
                        <Trophy className="h-3.5 w-3.5" />
                        <span>
                          {uiText(langMode, '已彻底掌握·直接斩题', 'Mark Mastered Now')}
                        </span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => markMistakeMastered(q.id, false)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>
                          {uiText(langMode, '移回错题本重练', 'Restore to Active Mistakes')}
                        </span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  Search,
  Sparkles,
  Trophy,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { QUESTIONS_BY_VISUAL_ID, VISUAL_CATALOG } from '../data';
import { useAppStore } from '../store/AppContext';
import { shuffleWithRng } from '../store/examGenerator';
import { uiText } from '../store/i18n';
import type { PracticeLaunchConfig } from '../store/types';
import type { VisualGroup, VisualItemMeta } from '../types/schema';
import { VisualRenderer } from '../visuals/VisualRenderer';

interface SignsPageProps {
  onLaunchPractice: (config: PracticeLaunchConfig) => void;
}

const GROUP_TABS: Array<{
  id: VisualGroup | 'all';
  zh: string;
  en: string;
}> = [
  { id: 'all', zh: '全部图鉴', en: 'All Visuals' },
  { id: 'mandatory-sign', zh: '蓝圈强制标志', en: 'Mandatory' },
  { id: 'prohibitory-sign', zh: '红圈禁令标志', en: 'Prohibitory' },
  { id: 'warning-sign', zh: '红三角警告标志', en: 'Warning' },
  { id: 'info-expressway-sign', zh: '快速公路/指示', en: 'Expressway & Info' },
  { id: 'zone-supplementary-sign', zh: '学区/乐龄区/辅助', en: 'Zones & Special' },
  { id: 'road-marking', zh: '路面标线与巴士道', en: 'Road Markings' },
  { id: 'traffic-scenario', zh: '左行路口场景图', en: 'LHT Scenarios' },
  { id: 'hand-signal', zh: '交警与右舵手势', en: 'Hand Signals' },
];

export const SignsPage: React.FC<SignsPageProps> = ({ onLaunchPractice }) => {
  const { state, recordSignQuizAnswer } = useAppStore();
  const { langMode, signQuizBestStreak } = state;

  const [viewMode, setViewMode] = useState<'gallery' | 'quiz'>('gallery');
  const [selectedGroup, setSelectedGroup] = useState<VisualGroup | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [inspectedItem, setInspectedItem] = useState<VisualItemMeta | null>(null);

  // Flash-Drill Quiz State
  const [quizItem, setQuizItem] = useState<VisualItemMeta | null>(null);
  const [quizOptions, setQuizOptions] = useState<VisualItemMeta[]>([]);
  const [pickedQuizId, setPickedQuizId] = useState<string | null>(null);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [quizStats, setQuizStats] = useState({ total: 0, right: 0 });

  const generateNextQuizRound = useCallback(() => {
    if (VISUAL_CATALOG.length < 4) return;
    const target =
      VISUAL_CATALOG[Math.floor(Math.random() * VISUAL_CATALOG.length)];
    // Prefer distractors from same group first for realistic challenge
    const sameGroup = shuffleWithRng(
      VISUAL_CATALOG.filter((v) => v.id !== target.id && v.group === target.group)
    );
    const otherGroup = shuffleWithRng(
      VISUAL_CATALOG.filter((v) => v.id !== target.id && v.group !== target.group)
    );
    const distractors = [...sameGroup, ...otherGroup].slice(0, 3);
    const choices = shuffleWithRng([target, ...distractors]);

    setQuizItem(target);
    setQuizOptions(choices);
    setPickedQuizId(null);
  }, []);

  useEffect(() => {
    if (viewMode === 'quiz' && !quizItem) {
      generateNextQuizRound();
    }
  }, [viewMode, quizItem, generateNextQuizRound]);

  const handlePickQuizOption = useCallback(
    (choiceId: string) => {
      if (!quizItem || pickedQuizId !== null) return;
      setPickedQuizId(choiceId);
      const isRight = choiceId === quizItem.id;
      const nextStreak = isRight ? currentStreak + 1 : 0;
      setCurrentStreak(nextStreak);
      setQuizStats((s) => ({
        total: s.total + 1,
        right: s.right + (isRight ? 1 : 0),
      }));
      recordSignQuizAnswer(nextStreak);
    },
    [quizItem, pickedQuizId, currentStreak, recordSignQuizAnswer]
  );

  // Keyboard shortcuts for Flash-Drill
  useEffect(() => {
    if (viewMode !== 'quiz' || !quizItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '1' && e.key <= '4') {
        const idx = Number(e.key) - 1;
        const choice = quizOptions[idx];
        if (choice && pickedQuizId === null) {
          e.preventDefault();
          handlePickQuizOption(choice.id);
        }
      } else if ((e.key === 'Enter' || e.key === 'ArrowRight') && pickedQuizId !== null) {
        e.preventDefault();
        generateNextQuizRound();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, quizItem, quizOptions, pickedQuizId, handlePickQuizOption, generateNextQuizRound]);

  const filteredCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VISUAL_CATALOG.filter((item) => {
      if (selectedGroup !== 'all' && item.group !== selectedGroup) return false;
      if (q) {
        const hay = [
          item.id,
          item.title.en,
          item.title.zh,
          item.sgTerm ?? '',
          item.cnEquivalent ?? '',
          item.meaning.en,
          item.meaning.zh,
          item.examTip.en,
          item.examTip.zh,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedGroup, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Header & Mode Switcher */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-black text-slate-900 dark:text-white sm:text-2xl">
              {uiText(
                langMode,
                `新加坡交通标志·标线·手势全图鉴 (${VISUAL_CATALOG.length})`,
                `Singapore Road Signs, Markings & Signals Encyclopedia (${VISUAL_CATALOG.length})`
              )}
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
              {uiText(
                langMode,
                '全矢量高清还原 LTA 官方规范，内置「新加坡用词 vs 国内驾考对照」与考场防坑口诀。',
                'Crisp vector illustrations with SG-vs-CN terminology notes, exam tips, and rapid-fire sign recognition drill.'
              )}
            </p>
          </div>

          <div className="flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-950">
            <button
              type="button"
              onClick={() => setViewMode('gallery')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-extrabold transition-all ${
                viewMode === 'gallery'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              <span>{uiText(langMode, '分类图鉴百科', 'Encyclopedia')}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('quiz')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-extrabold transition-all ${
                viewMode === 'quiz'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Zap className="h-4 w-4" />
              <span>{uiText(langMode, '极速认标闪电战', 'Sign Flash-Drill')}</span>
            </button>
          </div>
        </div>

        {/* Gallery Filters */}
        {viewMode === 'gallery' && (
          <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="flex flex-wrap gap-1.5">
              {GROUP_TABS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelectedGroup(g.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                    selectedGroup === g.id
                      ? 'bg-red-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {langMode === 'en' ? g.en : g.zh}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={uiText(
                  langMode,
                  '搜索标志名称、新加坡华文术语或国内叫法（如：路隆 / 减速带 / zig-zag / 交通圈 / Silver Zone）...',
                  'Search sign title, SG term, CN equivalent, or rule...'
                )}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-8 text-xs font-medium text-slate-900 focus:border-red-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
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
          </div>
        )}
      </section>

      {/* ==================== MODE 1: ENCYCLOPEDIA GALLERY ==================== */}
      {viewMode === 'gallery' && (
        <section className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredCatalog.map((item) => {
            const linkedCount = QUESTIONS_BY_VISUAL_ID[item.id]?.length ?? 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setInspectedItem(item)}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-2xs hover:border-red-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-red-500 transition-all"
              >
                <div>
                  <div className="flex h-40 items-center justify-center rounded-xl bg-slate-50 p-3 dark:bg-slate-950/70">
                    <VisualRenderer
                      visualId={item.id}
                      showCaption={false}
                      className="max-h-34 w-full"
                    />
                  </div>

                  <div className="mt-3 space-y-1">
                    <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-red-600 dark:text-white dark:group-hover:text-red-400">
                      {langMode === 'en' ? item.title.en : item.title.zh}
                    </h3>
                    {langMode !== 'en' && (
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {item.title.en}
                      </p>
                    )}
                    {item.cnEquivalent && langMode !== 'en' && (
                      <p className="inline-block rounded-md bg-amber-500/10 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                        国内对照：{item.cnEquivalent}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px] font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <span>
                    {linkedCount > 0
                      ? uiText(langMode, `关联真题 ${linkedCount} 道`, `${linkedCount} exam Qs`)
                      : uiText(langMode, '点击查看考点详解', 'View exam tip')}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:translate-x-0.5 group-hover:text-red-500 transition-transform" />
                </div>
              </button>
            );
          })}
        </section>
      )}

      {/* ==================== MODE 2: FLASH-DRILL QUIZ ==================== */}
      {viewMode === 'quiz' && quizItem && (
        <section className="mx-auto max-w-3xl space-y-5">
          {/* Streak Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-sm font-black text-orange-600 dark:text-orange-400">
                <Flame className="h-5 w-5" />
                <span>
                  {uiText(langMode, `当前连对：${currentStreak}`, `Streak: ${currentStreak}`)}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-sm font-bold text-amber-600 dark:text-amber-400">
                <Trophy className="h-4 w-4" />
                <span>
                  {uiText(
                    langMode,
                    `最高纪录：${signQuizBestStreak}`,
                    `Best: ${signQuizBestStreak}`
                  )}
                </span>
              </div>
            </div>

            <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
              {uiText(
                langMode,
                `本轮正确率：${quizStats.right} / ${quizStats.total}`,
                `Accuracy: ${quizStats.right} / ${quizStats.total}`
              )}
            </div>
          </div>

          {/* Quiz Card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <p className="text-center text-xs font-extrabold uppercase tracking-wider text-slate-400">
              {uiText(
                langMode,
                '请判断下方新加坡交通标志 / 标线 / 手势的准确含义：',
                'Identify this official Singapore traffic sign, marking, or signal:'
              )}
            </p>

            <div className="my-5 flex justify-center rounded-2xl border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
              <div className="w-full max-w-[240px]">
                <VisualRenderer
                  visualId={quizItem.id}
                  showCaption={false}
                  className="mx-auto max-h-52 w-full"
                />
              </div>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {quizOptions.map((opt, idx) => {
                const isPicked = pickedQuizId === opt.id;
                const isAnswer = opt.id === quizItem.id;
                const revealed = pickedQuizId !== null;

                let cls =
                  'border-slate-200 bg-white hover:border-red-400 dark:border-slate-800 dark:bg-slate-950/60';
                if (revealed) {
                  if (isAnswer) {
                    cls =
                      'border-emerald-500 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-950/40';
                  } else if (isPicked) {
                    cls =
                      'border-rose-500 bg-rose-50 dark:border-rose-500 dark:bg-rose-950/40';
                  } else {
                    cls = 'border-slate-200 opacity-60 dark:border-slate-800';
                  }
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={revealed}
                    onClick={() => handlePickQuizOption(opt.id)}
                    className={`flex items-start justify-between gap-2 rounded-xl border-2 p-3.5 text-left transition-all ${cls}`}
                  >
                    <div>
                      <span className="inline-block rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {idx + 1}
                      </span>
                      <p className="mt-1 text-sm font-extrabold text-slate-900 dark:text-white">
                        {langMode === 'en' ? opt.title.en : opt.title.zh}
                      </p>
                      {langMode === 'bilingual' && (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {opt.title.en}
                        </p>
                      )}
                    </div>
                    {revealed && isAnswer && (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                    )}
                    {revealed && isPicked && !isAnswer && (
                      <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                    )}
                  </button>
                );
              })}
            </div>

            {pickedQuizId !== null && (
              <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                <div className="rounded-xl bg-amber-50/80 p-4 text-xs leading-relaxed dark:bg-amber-950/30">
                  <div className="flex items-center gap-1.5 font-extrabold text-amber-900 dark:text-amber-300">
                    <Sparkles className="h-4 w-4" />
                    <span>{uiText(langMode, 'BTT 必考要点：', 'BTT Exam Tip:')}</span>
                  </div>
                  <p className="mt-1 font-medium text-slate-800 dark:text-slate-200">
                    {langMode === 'en' ? quizItem.examTip.en : quizItem.examTip.zh}
                  </p>
                  {langMode === 'bilingual' && (
                    <p className="mt-1 text-slate-600 dark:text-slate-400">
                      {quizItem.examTip.en}
                    </p>
                  )}
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={generateNextQuizRound}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-red-700"
                  >
                    <span>{uiText(langMode, '下一张标志 (Enter)', 'Next Sign (Enter)')}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ==================== MODAL INSPECTOR FOR VISUAL ITEM ==================== */}
      {inspectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setInspectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono text-xs font-bold text-slate-400">
                  {inspectedItem.id}
                </span>
                <h2 className="text-xl font-black text-slate-900 dark:text-white">
                  {inspectedItem.title.zh}
                </h2>
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
                  {inspectedItem.title.en}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setInspectedItem(null)}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="my-4 flex justify-center rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
              <div className="w-full max-w-[260px]">
                <VisualRenderer
                  visualId={inspectedItem.id}
                  showCaption={false}
                  className="mx-auto max-h-56 w-full"
                />
              </div>
            </div>

            {(inspectedItem.sgTerm || inspectedItem.cnEquivalent) && (
              <div className="mb-4 flex flex-wrap gap-2">
                {inspectedItem.sgTerm && (
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    SG 官方用词：{inspectedItem.sgTerm}
                  </span>
                )}
                {inspectedItem.cnEquivalent && (
                  <span className="rounded-lg bg-amber-500/15 px-2.5 py-1 text-xs font-bold text-amber-800 dark:text-amber-300">
                    国内对应：{inspectedItem.cnEquivalent}
                  </span>
                )}
              </div>
            )}

            <div className="space-y-3 text-sm leading-relaxed">
              <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                <p className="text-xs font-extrabold uppercase text-slate-400">
                  {uiText(langMode, '法规含义', 'Official Meaning')}
                </p>
                <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">
                  {inspectedItem.meaning.zh}
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  {inspectedItem.meaning.en}
                </p>
              </div>

              <div className="rounded-xl border border-amber-300/80 bg-amber-50/70 p-3.5 dark:border-amber-700/50 dark:bg-amber-950/30">
                <p className="text-xs font-extrabold uppercase text-amber-800 dark:text-amber-300">
                  {uiText(langMode, 'BTT 必考防坑口诀', 'BTT Exam Tip')}
                </p>
                <p className="mt-1 font-semibold text-amber-950 dark:text-amber-100">
                  {inspectedItem.examTip.zh}
                </p>
                <p className="mt-1 text-xs text-amber-900/80 dark:text-amber-200/80">
                  {inspectedItem.examTip.en}
                </p>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => {
                  const titleKeyword = inspectedItem.title.en.split('(')[0].trim();
                  setInspectedItem(null);
                  onLaunchPractice({
                    mode: 'visuals',
                    searchQuery: titleKeyword,
                  });
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-red-700"
              >
                <span>{uiText(langMode, '去刷关联图形真题', 'Practice Linked Questions')}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

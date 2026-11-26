import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  History,
  Monitor,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import { QuestionCard } from '../components/QuestionCard';
import { ALL_QUESTIONS, CATEGORIES, QUESTION_MAP } from '../data';
import { useAppStore } from '../store/AppContext';
import {
  BTT_EXAM_DURATION_SECONDS,
  BTT_EXAM_PASS_SCORE,
  BTT_EXAM_QUESTION_COUNT,
  generateExamQuestions,
  getExamPaperTitle,
} from '../store/examGenerator';
import { formatDuration, uiText } from '../store/i18n';
import type { ExamAttemptRecord, ExamPaperMode, ExamUiSkin } from '../store/types';
import type { BttQuestion, CategoryId } from '../types/schema';
import { VisualRenderer } from '../visuals/VisualRenderer';

type ExamPhase = 'lobby' | 'running' | 'report';
type ReportFilter = 'wrong' | 'flagged' | 'all';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export const MockExamPage: React.FC = () => {
  const { state, recordExamAttempt, toggleBookmark } = useAppStore();
  const { langMode, records, bookmarks, examHistory } = state;

  const [phase, setPhase] = useState<ExamPhase>('lobby');
  const [selectedPaperMode, setSelectedPaperMode] = useState<ExamPaperMode>('random');
  const [uiSkin, setUiSkin] = useState<ExamUiSkin>('classic-centre');

  // Active running exam state
  const [examQuestions, setExamQuestions] = useState<BttQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(BTT_EXAM_DURATION_SECONDS);
  const [startedAt, setStartedAt] = useState<number>(0);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);

  // Completed / historical exam report state
  const [activeReport, setActiveReport] = useState<ExamAttemptRecord | null>(null);
  const [reportFilter, setReportFilter] = useState<ReportFilter>('wrong');

  const startExam = useCallback(
    (mode: ExamPaperMode, skin: ExamUiSkin = uiSkin) => {
      const generated = generateExamQuestions(
        ALL_QUESTIONS,
        mode,
        records,
        BTT_EXAM_QUESTION_COUNT
      );
      const initAns: Record<string, number | null> = {};
      for (const q of generated) initAns[q.id] = null;

      setSelectedPaperMode(mode);
      setUiSkin(skin);
      setExamQuestions(generated);
      setAnswers(initAns);
      setFlaggedIds([]);
      setCurrentIdx(0);
      setSecondsLeft(BTT_EXAM_DURATION_SECONDS);
      setStartedAt(Date.now());
      setShowSubmitConfirm(false);
      setPhase('running');
    },
    [records, uiSkin]
  );

  const finalizeExam = useCallback(() => {
    const durationSeconds = Math.min(
      BTT_EXAM_DURATION_SECONDS,
      Math.max(1, Math.round((Date.now() - startedAt) / 1000))
    );

    let score = 0;
    const categoryBreakdown: Partial<
      Record<CategoryId, { correct: number; total: number }>
    > = {};
    const outcomes: Array<{
      questionId: string;
      selectedOption: number;
      isCorrect: boolean;
    }> = [];

    for (const q of examQuestions) {
      const picked = answers[q.id] ?? null;
      const isCorrect = picked !== null && picked === q.correctIndex;
      if (isCorrect) score += 1;

      const prevCat = categoryBreakdown[q.category] ?? { correct: 0, total: 0 };
      categoryBreakdown[q.category] = {
        correct: prevCat.correct + (isCorrect ? 1 : 0),
        total: prevCat.total + 1,
      };

      outcomes.push({
        questionId: q.id,
        selectedOption: picked ?? -1,
        isCorrect,
      });
    }

    const total = examQuestions.length;
    const passMark = Math.ceil(total * 0.9);
    const attempt: ExamAttemptRecord = {
      id: `exam-${Date.now()}`,
      paperMode: selectedPaperMode,
      paperTitle: getExamPaperTitle(selectedPaperMode),
      timestamp: Date.now(),
      durationSeconds,
      score,
      total,
      passed: score >= passMark,
      uiSkin,
      categoryBreakdown,
      questionIds: examQuestions.map((q) => q.id),
      answers: { ...answers },
      flaggedIds: [...flaggedIds],
    };

    recordExamAttempt(attempt, outcomes);
    setActiveReport(attempt);
    setReportFilter(score === total ? 'all' : 'wrong');
    setShowSubmitConfirm(false);
    setPhase('report');
  }, [
    startedAt,
    examQuestions,
    answers,
    selectedPaperMode,
    uiSkin,
    flaggedIds,
    recordExamAttempt,
  ]);

  // Countdown timer during running exam
  useEffect(() => {
    if (phase !== 'running') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  // Auto-submit if clock hits 00:00
  useEffect(() => {
    if (phase === 'running' && secondsLeft === 0) {
      finalizeExam();
    }
  }, [phase, secondsLeft, finalizeExam]);

  const activeQuestion = examQuestions[currentIdx] ?? null;

  const toggleFlagCurrent = useCallback(() => {
    if (!activeQuestion) return;
    setFlaggedIds((prev) =>
      prev.includes(activeQuestion.id)
        ? prev.filter((id) => id !== activeQuestion.id)
        : [...prev, activeQuestion.id]
    );
  }, [activeQuestion]);

  // Keyboard navigation inside running exam
  useEffect(() => {
    if (phase !== 'running' || !activeQuestion || showSubmitConfirm) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '1' && e.key <= '4') {
        const idx = Number(e.key) - 1;
        if (idx < activeQuestion.options.length) {
          e.preventDefault();
          setAnswers((prev) => ({ ...prev, [activeQuestion.id]: idx }));
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentIdx((i) => Math.min(examQuestions.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFlagCurrent();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, activeQuestion, examQuestions.length, showSubmitConfirm, toggleFlagCurrent]);

  const answeredCount = useMemo(
    () => Object.values(answers).filter((v) => v !== null).length,
    [answers]
  );
  const unansweredCount = examQuestions.length - answeredCount;

  // Best score lookup for Benchmark Papers #1..#10
  const benchmarkBest = useMemo(() => {
    const map: Record<string, { score: number; total: number; passed: boolean }> = {};
    for (const item of examHistory) {
      if (item.paperMode.startsWith('benchmark-')) {
        const prev = map[item.paperMode];
        if (!prev || item.score > prev.score) {
          map[item.paperMode] = {
            score: item.score,
            total: item.total,
            passed: item.passed,
          };
        }
      }
    }
    return map;
  }, [examHistory]);

  // ==================== PHASE 1: LOBBY ====================
  if (phase === 'lobby') {
    return (
      <div className="space-y-6">
        {/* Rules Banner */}
        <section className="rounded-3xl border border-slate-200 bg-gradient-to-r from-slate-900 via-slate-900 to-red-950 p-6 text-white shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-extrabold text-amber-300">
                <ShieldCheck className="h-4 w-4" />
                {uiText(
                  langMode,
                  '新加坡交警 SPF 官方 BTT 考试规格 1:1 仿真',
                  'Official Singapore SPF BTT Exam Specification'
                )}
              </span>
              <h1 className="text-2xl font-black sm:text-3xl">
                {uiText(
                  langMode,
                  '全真模拟考场（50题 · 50分钟 · 45分及格）',
                  'Authentic BTT Mock Exam Simulator (50Q · 50m · 90% Pass)'
                )}
              </h1>
              <p className="max-w-3xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                {langMode === 'en'
                  ? '50 Multiple-Choice Questions · 50 Minutes · Minimum 45/50 (90% — at most 5 wrong answers!) to pass. Zero answer leak during the exam; wrong answers automatically enroll into your SM-2 Mistake Notebook upon submission.'
                  : '正式考试共 50 道单选题，限时 50 分钟，必须答对至少 45 题（90%，最多只能错 5 题！）方可通过。考试途中零答案剧透，交卷后错题将自动收入智能错题本与艾宾浩斯队列。'}
              </p>
            </div>

            {/* Exam UI Skin Selector */}
            <div className="rounded-2xl border border-white/15 bg-white/5 p-3.5 backdrop-blur-xs">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                {uiText(langMode, '选择考场界面皮肤（考中可随时切换）', 'Exam Interface Mode')}
              </div>
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setUiSkin('classic-centre')}
                  className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold transition-all ${
                    uiSkin === 'classic-centre'
                      ? 'bg-amber-400 text-slate-950 shadow-xs'
                      : 'bg-white/10 text-slate-200 hover:bg-white/15'
                  }`}
                >
                  <Monitor className="h-4 w-4" />
                  <span>
                    {langMode === 'en'
                      ? 'CDC/BBDC/SSDC Kiosk Mode'
                      : '驾校考场触摸屏实机界面'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setUiSkin('modern')}
                  className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold transition-all ${
                    uiSkin === 'modern'
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'bg-white/10 text-slate-200 hover:bg-white/15'
                  }`}
                >
                  <Sparkles className="h-4 w-4" />
                  <span>{langMode === 'en' ? 'Modern Clean UI' : '现代清爽界面'}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Special Dynamic Exam Modes */}
        <section className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
                <ShieldCheck className="h-5 w-5" />
                <span className="text-xs font-extrabold uppercase tracking-wider">
                  {langMode === 'en' ? 'Recommended Standard' : '全真考纲标准配比'}
                </span>
              </div>
              <h2 className="mt-1.5 text-lg font-extrabold text-slate-900 dark:text-white">
                {uiText(
                  langMode,
                  '全真考纲权重随机模拟卷',
                  'Stratified Official Syllabus Random Paper'
                )}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {langMode === 'en'
                  ? 'Samples 50 questions proportionally across all 10 official BTD syllabus categories every time you start.'
                  : '严格按照新加坡交警 10 大考纲权重分层随机抽取 50 题，每次开考均为全新组合，最贴近真实机考体验。'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => startExam('random')}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-700 transition-colors"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>{uiText(langMode, '立即开考（50题）', 'Start Random Paper')}</span>
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-orange-200 bg-gradient-to-br from-white to-orange-50/50 p-5 shadow-2xs dark:border-orange-900/50 dark:from-slate-900 dark:to-orange-950/20">
            <div>
              <div className="flex items-center gap-2 text-orange-600 dark:text-orange-400">
                <AlertTriangle className="h-5 w-5" />
                <span className="text-xs font-extrabold uppercase tracking-wider">
                  {langMode === 'en' ? 'PRC Licence Conversion Special' : '中国驾照换证必刷'}
                </span>
              </div>
              <h2 className="mt-1.5 text-lg font-extrabold text-slate-900 dark:text-white">
                {uiText(
                  langMode,
                  '中国老司机防坑地狱专场卷',
                  'CN-Driver Killer Trap Exam'
                )}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {langMode === 'en'
                  ? '50 high-trap questions targeting right-to-left driving flips: red-light left turns, U-turns, clockwise roundabouts, Sat bus lanes & P-plate rules.'
                  : '50 道全由「中英右舵左行肌肉记忆反转」与高难度陷阱题组成！如果这套能拿 45+，正式考试闭眼稳过！'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => startExam('cn-trap-killer')}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-orange-700 transition-colors"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>{uiText(langMode, '挑战防坑地狱卷', 'Start Killer Trap Exam')}</span>
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-indigo-200 bg-gradient-to-br from-white to-indigo-50/40 p-5 shadow-2xs dark:border-indigo-900/50 dark:from-slate-900 dark:to-indigo-950/20">
            <div>
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                <Award className="h-5 w-5" />
                <span className="text-xs font-extrabold uppercase tracking-wider">
                  {langMode === 'en' ? 'Candidate Recalls & Wording Traps' : '真实考场高频还原'}
                </span>
              </div>
              <h2 className="mt-1.5 text-lg font-extrabold text-slate-900 dark:text-white">
                {uiText(
                  langMode,
                  '考场高频真题还原精选卷',
                  'Real-Exam Recall & Wording Traps Paper'
                )}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {langMode === 'en'
                  ? '50 questions drawn from public SPF/BTT recall sets & notorious wording nuances (Must vs Should, flashing green man, zig-zags).'
                  : '精选自公开真题库与考生高频回忆易错题（Must/May措辞陷阱、闪绿人、白锯齿线禁超车、涉水踩刹等）。'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => startExam('exam-recall-paper')}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 transition-colors"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>{uiText(langMode, '开考真题精选卷', 'Start Exam-Recall Paper')}</span>
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                <Target className="h-5 w-5" />
                <span className="text-xs font-extrabold uppercase tracking-wider">
                  {langMode === 'en' ? 'Adaptive Weakness Drill' : '智能查漏补缺'}
                </span>
              </div>
              <h2 className="mt-1.5 text-lg font-extrabold text-slate-900 dark:text-white">
                {uiText(
                  langMode,
                  '个人错题与未见难题强化卷',
                  'Targeted Mistakes & Unseen Weakness Paper'
                )}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {langMode === 'en'
                  ? 'Prioritizes your active mistakes, past misses, and unseen medium/hard questions into a personalized 50Q test.'
                  : '优先抽取你错题本中的未斩错题、历史易错题与从未见过的中高难度盲区题，考前最后一轮扫盲利器。'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => startExam('weakness-drill')}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 transition-colors"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>{uiText(langMode, '生成专属扫盲卷', 'Start Weakness Paper')}</span>
            </button>
          </div>
        </section>

        {/* 10 Fixed Benchmark Papers */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              {uiText(
                langMode,
                '10 套标准基准押题套卷（Paper #1 – #10 无重叠全覆盖）',
                '10 Fixed Benchmark Standard Papers (Paper #1 – #10)'
              )}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {uiText(
                langMode,
                '每套固定 50 题且跨套无重复覆盖核心题库，方便二刷对比提分幅度：',
                'Deterministic 50-question papers sweeping cleanly across the question bank so you can benchmark progress:'
              )}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {Array.from({ length: 10 }, (_, idx) => {
              const paperNum = idx + 1;
              const mode: ExamPaperMode = `benchmark-${paperNum}`;
              const best = benchmarkBest[mode];

              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => startExam(mode)}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 text-left hover:border-red-500 hover:bg-white dark:border-slate-800 dark:bg-slate-950/50 dark:hover:border-red-500 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-black text-slate-800 group-hover:text-red-600 dark:text-slate-200 dark:group-hover:text-red-400">
                      PAPER #{paperNum}
                    </span>
                    {best && (
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                          best.passed
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                        }`}
                      >
                        {best.passed ? 'PASS' : 'RETRY'}
                      </span>
                    )}
                  </div>
                  <div className="mt-3">
                    {best ? (
                      <p className="text-base font-black text-slate-900 dark:text-white">
                        {best.score}
                        <span className="text-xs font-semibold text-slate-400">
                          /{best.total}
                        </span>
                      </p>
                    ) : (
                      <p className="text-xs font-semibold text-slate-400">
                        {langMode === 'en' ? 'Not attempted' : '尚未挑战 →'}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Exam History */}
        {examHistory.length > 0 && (
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex items-center gap-2">
              <History className="h-5 w-5 text-slate-500" />
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                {uiText(
                  langMode,
                  `历史模考成绩单（共 ${examHistory.length} 次，点击查看错题诊断）`,
                  `Past Mock Exam Attempts (${examHistory.length} — click to inspect report)`
                )}
              </h2>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {examHistory.slice(0, 12).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveReport(item);
                    setReportFilter(item.score === item.total ? 'all' : 'wrong');
                    setPhase('report');
                  }}
                  className="flex w-full flex-wrap items-center justify-between gap-3 py-3 text-left hover:bg-slate-50/80 dark:hover:bg-slate-800/40 px-2 rounded-lg transition-colors"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {langMode === 'en' ? item.paperTitle.en : item.paperTitle.zh}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {new Date(item.timestamp).toLocaleString()} ·{' '}
                      {formatDuration(item.durationSeconds)}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-base font-black text-slate-900 dark:text-white">
                      {item.score} / {item.total}
                    </span>
                    <span
                      className={`rounded-lg px-2.5 py-1 text-xs font-extrabold ${
                        item.passed
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {item.passed
                        ? langMode === 'en'
                          ? 'PASS'
                          : '通过'
                        : langMode === 'en'
                        ? 'FAIL'
                        : '未过'}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  // ==================== PHASE 2: RUNNING EXAM ====================
  if (phase === 'running' && activeQuestion) {
    const pickedOption = answers[activeQuestion.id] ?? null;
    const isFlagged = flaggedIds.includes(activeQuestion.id);
    const showEnglish = langMode === 'en' || langMode === 'bilingual';
    const showChinese = langMode === 'zh' || langMode === 'bilingual';
    const isUrgentTime = secondsLeft <= 300;

    return (
      <div className="space-y-4">
        {/* Top Exam Terminal Header */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 shadow-xs ${
            uiSkin === 'classic-centre'
              ? 'border-slate-700 bg-slate-900 text-white'
              : 'border-slate-200 bg-white text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-white'
          }`}
        >
          <div className="flex items-center gap-3">
            <span
              className={`rounded-lg px-2.5 py-1 font-mono text-xs font-black ${
                uiSkin === 'classic-centre'
                  ? 'bg-amber-400 text-slate-950'
                  : 'bg-red-600 text-white'
              }`}
            >
              Q {currentIdx + 1} / {examQuestions.length}
            </span>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider opacity-80">
                {uiSkin === 'classic-centre'
                  ? 'SG DRIVING CENTRE · BTT TOUCH TERMINAL (CLASS 3/3A)'
                  : langMode === 'en'
                  ? getExamPaperTitle(selectedPaperMode).en
                  : getExamPaperTitle(selectedPaperMode).zh}
              </p>
              <p className="text-xs opacity-75">
                {uiText(
                  langMode,
                  `已答 ${answeredCount}/${examQuestions.length} · 标记 ${flaggedIds.length}`,
                  `Answered ${answeredCount}/${examQuestions.length} · Flagged ${flaggedIds.length}`
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Live Skin Switcher */}
            <button
              type="button"
              onClick={() =>
                setUiSkin((s) => (s === 'classic-centre' ? 'modern' : 'classic-centre'))
              }
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold ${
                uiSkin === 'classic-centre'
                  ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                  : 'border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              <span>
                {uiSkin === 'classic-centre'
                  ? langMode === 'en'
                    ? 'Switch to Modern'
                    : '切换现代界面'
                  : langMode === 'en'
                  ? 'Switch to Kiosk UI'
                  : '切换考场实机界面'}
              </span>
            </button>

            {/* Countdown Timer */}
            <div
              className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-sm font-black ${
                isUrgentTime
                  ? 'animate-pulse bg-rose-600 text-white'
                  : uiSkin === 'classic-centre'
                  ? 'bg-slate-800 text-amber-300 border border-slate-700'
                  : 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-amber-300'
              }`}
            >
              <Clock className="h-4 w-4" />
              <span>{formatDuration(secondsLeft)}</span>
            </div>

            <button
              type="button"
              onClick={() => setShowSubmitConfirm(true)}
              className="rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-emerald-700 transition-colors"
            >
              {uiText(langMode, '交卷判分', 'Submit Test')}
            </button>
          </div>
        </div>

        {/* Split Layout: Main Question Booth + 50-Button Kiosk Grid */}
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Question Pane */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 lg:col-span-8 ${
              uiSkin === 'classic-centre'
                ? 'border-2 border-slate-400 bg-slate-100 text-slate-950 dark:border-slate-700 dark:bg-slate-900 dark:text-white'
                : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
            }`}
          >
            {/* Visual Diagram (NO caption leak during live exam!) */}
            {activeQuestion.visualId && (
              <div className="mb-5 flex justify-center rounded-xl border border-slate-300/80 bg-white p-4 dark:border-slate-700 dark:bg-slate-950">
                <div className="w-full max-w-[250px]">
                  <VisualRenderer
                    visualId={activeQuestion.visualId}
                    showCaption={false}
                    className="mx-auto max-h-52 w-full"
                  />
                </div>
              </div>
            )}

            {/* Stem */}
            <div className="space-y-2">
              {showEnglish && (
                <h2 className="text-base font-extrabold leading-relaxed sm:text-lg">
                  {activeQuestion.stem.en}
                </h2>
              )}
              {showChinese && (
                <p
                  className={
                    showEnglish
                      ? 'text-sm font-semibold text-slate-600 dark:text-slate-300 sm:text-base'
                      : 'text-base font-extrabold leading-relaxed sm:text-lg'
                  }
                >
                  {activeQuestion.stem.zh}
                </p>
              )}
            </div>

            {/* Touch-Screen Options (NO green/red leak!) */}
            <div className="mt-6 space-y-3">
              {activeQuestion.options.map((opt, idx) => {
                const selected = pickedOption === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [activeQuestion.id]: idx }))
                    }
                    className={`flex w-full items-start gap-3.5 rounded-xl border-2 p-4 text-left transition-all ${
                      selected
                        ? uiSkin === 'classic-centre'
                          ? 'border-blue-700 bg-blue-600 text-white shadow-sm'
                          : 'border-red-600 bg-red-50/90 text-slate-900 dark:border-red-500 dark:bg-red-950/40 dark:text-white'
                        : uiSkin === 'classic-centre'
                        ? 'border-slate-300 bg-white text-slate-900 hover:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
                        : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-slate-700'
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-black ${
                        selected
                          ? uiSkin === 'classic-centre'
                            ? 'bg-amber-300 text-slate-950'
                            : 'bg-red-600 text-white'
                          : 'bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {OPTION_LETTERS[idx] ?? idx + 1}
                    </span>

                    <div className="flex-1 space-y-1">
                      {showEnglish && (
                        <div className="text-sm font-bold leading-snug sm:text-base">
                          {opt.en}
                        </div>
                      )}
                      {showChinese && (
                        <div
                          className={`text-xs sm:text-sm ${
                            selected && uiSkin === 'classic-centre'
                              ? 'text-blue-50'
                              : showEnglish
                              ? 'text-slate-600 dark:text-slate-300'
                              : 'font-bold'
                          }`}
                        >
                          {opt.zh}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Kiosk Action Controls */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-300/70 pt-4 dark:border-slate-800">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-800 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>{uiText(langMode, '上一题', 'Previous')}</span>
              </button>

              <button
                type="button"
                onClick={toggleFlagCurrent}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-extrabold transition-all ${
                  isFlagged
                    ? 'border-amber-500 bg-amber-400 text-slate-950'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-amber-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <Flag className={`h-4 w-4 ${isFlagged ? 'fill-current' : ''}`} />
                <span>
                  {isFlagged
                    ? uiText(langMode, '已标记复查 (F)', 'Flagged (F)')
                    : uiText(langMode, '不确定·标记复查 (F)', 'Flag for Review (F)')}
                </span>
              </button>

              {currentIdx < examQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIdx((i) => Math.min(examQuestions.length - 1, i + 1))
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-blue-700"
                >
                  <span>{uiText(langMode, '下一题', 'Next')}</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSubmitConfirm(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-700"
                >
                  <span>{uiText(langMode, '完成并交卷', 'Finish & Submit')}</span>
                </button>
              )}
            </div>
          </div>

          {/* 50-Question Touch Matrix Panel */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              {uiText(langMode, '50 题答题卡矩阵', '50-Question Touch Matrix')}
            </h3>

            <div className="mt-2 flex flex-wrap gap-3 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-blue-600" />
                {langMode === 'en' ? 'Answered' : '已答'} ({answeredCount})
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-amber-400" />
                {langMode === 'en' ? 'Flagged' : '标记'} ({flaggedIds.length})
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs border border-slate-300 bg-slate-100 dark:border-slate-700 dark:bg-slate-800" />
                {langMode === 'en' ? 'Blank' : '未答'} ({unansweredCount})
              </span>
            </div>

            <div className="mt-3 grid grid-cols-5 gap-1.5 sm:grid-cols-10 lg:grid-cols-5">
              {examQuestions.map((q, idx) => {
                const isCurr = idx === currentIdx;
                const isAns = answers[q.id] !== null;
                const isFlg = flaggedIds.includes(q.id);

                let cellClass =
                  'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300';
                if (isFlg) {
                  cellClass = 'border-amber-500 bg-amber-400 text-slate-950';
                } else if (isAns) {
                  cellClass = 'border-blue-600 bg-blue-600 text-white';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-9 rounded-lg border text-xs font-extrabold transition-all ${cellClass} ${
                      isCurr
                        ? 'ring-2 ring-red-500 ring-offset-2 dark:ring-offset-slate-900'
                        : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setPhase('lobby')}
                className="w-full rounded-xl border border-slate-200 py-2 text-xs font-bold text-slate-500 hover:bg-slate-50 hover:text-rose-600 dark:border-slate-800 dark:hover:bg-slate-800"
              >
                {uiText(langMode, '放弃本场退出考场', 'Abandon Exam & Return to Lobby')}
              </button>
            </div>
          </div>
        </div>

        {/* Confirm Submit Modal */}
        {showSubmitConfirm && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
          >
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                {uiText(langMode, '确认提交试卷？', 'Confirm Final Exam Submission?')}
              </h3>
              <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                <p>
                  • {uiText(langMode, '已作答题目：', 'Answered: ')}{' '}
                  <strong>
                    {answeredCount} / {examQuestions.length}
                  </strong>
                </p>
                {unansweredCount > 0 && (
                  <p className="font-bold text-rose-600 dark:text-rose-400">
                    •{' '}
                    {uiText(
                      langMode,
                      `警告：仍有 ${unansweredCount} 道题未作答（空题直接判错）！`,
                      `Warning: ${unansweredCount} question(s) are still unanswered!`
                    )}
                  </p>
                )}
                {flaggedIds.length > 0 && (
                  <p className="font-semibold text-amber-600 dark:text-amber-400">
                    •{' '}
                    {uiText(
                      langMode,
                      `共有 ${flaggedIds.length} 道标记复查题`,
                      `${flaggedIds.length} question(s) flagged for review`
                    )}
                  </p>
                )}
              </div>

              <div className="mt-5 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowSubmitConfirm(false)}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                >
                  {uiText(langMode, '返回继续检查', 'Keep Reviewing')}
                </button>
                <button
                  type="button"
                  onClick={finalizeExam}
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-emerald-700"
                >
                  {uiText(langMode, '确认交卷出分', 'Submit & Grade Now')}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ==================== PHASE 3: DIAGNOSTIC REPORT ====================
  if (phase === 'report' && activeReport) {
    const reportQuestions = activeReport.questionIds
      .map((id) => QUESTION_MAP[id])
      .filter((q): q is BttQuestion => Boolean(q));

    const wrongQuestions = reportQuestions.filter(
      (q) => activeReport.answers[q.id] !== q.correctIndex
    );
    const flaggedQuestions = reportQuestions.filter((q) =>
      activeReport.flaggedIds.includes(q.id)
    );

    const displayedQuestions =
      reportFilter === 'wrong'
        ? wrongQuestions
        : reportFilter === 'flagged'
        ? flaggedQuestions
        : reportQuestions;

    const pct = Math.round((activeReport.score / Math.max(1, activeReport.total)) * 100);

    return (
      <div className="space-y-6">
        {/* Result Hero Banner */}
        <section
          className={`rounded-3xl border p-6 sm:p-8 ${
            activeReport.passed
              ? 'border-emerald-300 bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:border-emerald-800/60 dark:from-emerald-950/40 dark:via-slate-900 dark:to-teal-950/20'
              : 'border-rose-300 bg-gradient-to-br from-rose-50 via-white to-orange-50 dark:border-rose-800/60 dark:from-rose-950/40 dark:via-slate-900 dark:to-orange-950/20'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2">
                {activeReport.passed ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-1 text-xs font-black text-white">
                    <CheckCircle2 className="h-4 w-4" />
                    {uiText(langMode, 'PASS · 恭喜达到 90% 通关标准！', 'PASSED (>= 90%)!')}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-3.5 py-1 text-xs font-black text-white">
                    <XCircle className="h-4 w-4" />
                    {uiText(
                      langMode,
                      `FAIL · 未达 ${BTT_EXAM_PASS_SCORE}/50 (90%) 及格线`,
                      `FAILED (Requires ${BTT_EXAM_PASS_SCORE}/50 = 90%)`
                    )}
                  </span>
                )}
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {langMode === 'en'
                    ? activeReport.paperTitle.en
                    : activeReport.paperTitle.zh}
                </span>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-black text-slate-900 dark:text-white sm:text-5xl">
                  {activeReport.score} / {activeReport.total}
                </span>
                <span className="text-xl font-extrabold text-slate-500">({pct}%)</span>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
                {uiText(
                  langMode,
                  `用时 ${formatDuration(activeReport.durationSeconds)} · 共错 ${wrongQuestions.length} 题（所有错题已自动录入「智能错题本」与艾宾浩斯复习队列！）`,
                  `Time spent: ${formatDuration(activeReport.durationSeconds)} · ${wrongQuestions.length} mistake(s) automatically enrolled in your SM-2 Mistake Notebook.`
                )}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => startExam(activeReport.paperMode)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-red-700"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{uiText(langMode, '再测同模式一卷', 'Retake Mode')}</span>
              </button>
              <button
                type="button"
                onClick={() => setPhase('lobby')}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {uiText(langMode, '返回模考大厅', 'Back to Exam Lobby')}
              </button>
            </div>
          </div>

          {/* Category Accuracy Breakdown */}
          <div className="mt-6 grid gap-2.5 border-t border-slate-200/70 pt-5 dark:border-slate-800 sm:grid-cols-2 lg:grid-cols-5">
            {CATEGORIES.map((cat) => {
              const stat = activeReport.categoryBreakdown[cat.id];
              if (!stat || stat.total === 0) return null;
              const catPct = Math.round((stat.correct / stat.total) * 100);
              return (
                <div
                  key={cat.id}
                  className="rounded-xl border border-slate-200/80 bg-white/80 p-3 dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="truncate text-slate-700 dark:text-slate-200">
                      {langMode === 'en' ? cat.shortTitle.en : cat.shortTitle.zh}
                    </span>
                    <span
                      className={
                        catPct >= 90
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }
                    >
                      {stat.correct}/{stat.total}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className={`h-full rounded-full ${
                        catPct >= 90 ? 'bg-emerald-500' : 'bg-rose-500'
                      }`}
                      style={{ width: `${catPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Detailed Question Review Filter Tabs */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setReportFilter('wrong')}
              className={`rounded-xl px-3.5 py-2 text-xs font-extrabold ${
                reportFilter === 'wrong'
                  ? 'bg-rose-600 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300'
              }`}
            >
              {uiText(
                langMode,
                `错题与漏答 (${wrongQuestions.length})`,
                `Wrong & Unanswered (${wrongQuestions.length})`
              )}
            </button>
            <button
              type="button"
              onClick={() => setReportFilter('flagged')}
              className={`rounded-xl px-3.5 py-2 text-xs font-extrabold ${
                reportFilter === 'flagged'
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-white text-slate-600 border border-slate-200 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300'
              }`}
            >
              {uiText(
                langMode,
                `标记复查题 (${flaggedQuestions.length})`,
                `Flagged (${flaggedQuestions.length})`
              )}
            </button>
            <button
              type="button"
              onClick={() => setReportFilter('all')}
              className={`rounded-xl px-3.5 py-2 text-xs font-extrabold ${
                reportFilter === 'all'
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                  : 'bg-white text-slate-600 border border-slate-200 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300'
              }`}
            >
              {uiText(
                langMode,
                `全部试卷解析 (${reportQuestions.length})`,
                `All Questions (${reportQuestions.length})`
              )}
            </button>
          </div>

          {displayedQuestions.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm font-bold text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              {uiText(
                langMode,
                '太棒了！该列表下没有任何题目。',
                'Awesome — zero questions in this filter!'
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {displayedQuestions.map((q) => {
                const origNumber = activeReport.questionIds.indexOf(q.id) + 1;
                return (
                  <QuestionCard
                    key={q.id}
                    question={q}
                    langMode={langMode}
                    selectedOption={activeReport.answers[q.id] ?? null}
                    isSubmitted={true}
                    isBookmarked={bookmarks.includes(q.id)}
                    onToggleBookmark={() => toggleBookmark(q.id)}
                    record={records[q.id]}
                    indexBadge={`Q${origNumber}`}
                  />
                );
              })}
            </div>
          )}
        </section>
      </div>
    );
  }

  return null;
};

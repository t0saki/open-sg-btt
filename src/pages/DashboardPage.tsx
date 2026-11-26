import React, { useMemo } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Brain,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Flame,
  FlaskConical,
  ShieldAlert,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import {
  ALL_QUESTIONS,
  CATEGORIES,
  QUESTIONS_BY_CATEGORY,
  VISUAL_CATALOG,
} from '../data';
import { useAppStore } from '../store/AppContext';
import { isExamRecallQuestion } from '../store/examGenerator';
import { uiText } from '../store/i18n';
import { calculateReadinessScore, calculateStudyStreak } from '../store/sm2';
import type { NavTab, PracticeLaunchConfig } from '../store/types';
import type { CategoryId } from '../types/schema';

interface DashboardPageProps {
  onNavigate: (tab: NavTab) => void;
  onLaunchPractice: (config: PracticeLaunchConfig) => void;
  onOpenSettings: () => void;
}

interface PlanStep {
  id: string;
  durationBadge: string;
  titleZh: string;
  titleEn: string;
  descZh: string;
  descEn: string;
  actionZh: string;
  actionEn: string;
  onGo: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  onNavigate,
  onLaunchPractice,
  onOpenSettings,
}) => {
  const {
    state,
    setStudyPlanMode,
    togglePlanStep,
    dueSm2Ids,
    activeMistakeIds,
  } = useAppStore();
  const { langMode, studyPlanMode, completedPlanSteps, examDate } = state;

  const readiness = useMemo(
    () => calculateReadinessScore(state, ALL_QUESTIONS),
    [state]
  );

  const streakDays = useMemo(
    () => calculateStudyStreak(state.studyDays),
    [state.studyDays]
  );

  const cnTrapCount = useMemo(
    () =>
      ALL_QUESTIONS.filter(
        (q) => q.category === 'cn-to-sg-special-traps' || Boolean(q.cnDriverTrap)
      ).length,
    []
  );

  const recallCount = useMemo(
    () => ALL_QUESTIONS.filter(isExamRecallQuestion).length,
    []
  );

  const bestExamScore = useMemo(() => {
    if (state.examHistory.length === 0) return null;
    return Math.max(...state.examHistory.map((e) => e.score));
  }, [state.examHistory]);

  const daysUntilExam = useMemo(() => {
    if (!examDate) return null;
    const target = new Date(`${examDate}T00:00:00`);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((target.getTime() - today.getTime()) / (24 * 3600 * 1000));
  }, [examDate]);

  const planSteps: PlanStep[] = useMemo(() => {
    if (studyPlanMode === '2h-cram') {
      return [
        {
          id: 'cram-1',
          durationBadge: '20 MIN',
          titleZh: '第一步：反转国内右行肌肉记忆 + 速记必考死数字',
          titleEn: 'Step 1: Flip CN→SG Muscle Memory & Memorize Legal Numbers',
          descZh:
            '先看《换证宝典》里的「中英左行反转矩阵」与「考前2小时保命数字表」：红灯禁左转、默认禁掉头、顺时针环岛让右车、全天巴士道周六陷阱、1.35米儿童座椅、35μg酒驾、P牌13分吊销。',
          descEn:
            'Read the CN-vs-SG Flip Matrix & 2-Hour Cram Sheet: NO left turn on red, no U-turn unless signed, clockwise roundabouts, Sat full-day bus lanes, 1.35m child rule, 35μg alcohol, P-plate >12 pts revocation.',
          actionZh: '打开换证速记宝典',
          actionEn: 'Open Cram Handbook',
          onGo: () => onNavigate('handbook'),
        },
        {
          id: 'cram-2',
          durationBadge: '35 MIN',
          titleZh: '第二步：刷穿「中国老司机防坑专项」与「高频真题还原」',
          titleEn: 'Step 2: Drill CN-Driver Trap Bank & Real-Exam Recalls',
          descZh:
            '老司机挂在43-44分不是因为不会开车，而是掉进惯性思维与英文措辞陷阱！集中火力刷防坑题与考场还原真题。',
          descEn:
            'Experienced PRC drivers rarely fail basic signs—they fail habit traps and subtle SG BTT wording. Drill the CN-Trap & Exam-Recall sets first.',
          actionZh: '直奔老司机防坑题库',
          actionEn: 'Drill CN-Driver Traps',
          onGo: () => onLaunchPractice({ mode: 'cn-traps' }),
        },
        {
          id: 'cram-3',
          durationBadge: '20 MIN',
          titleZh: '第三步：极速认标闪电战 + 左行路口交互沙盘演练',
          titleEn: 'Step 3: Road Sign Flash-Drill & Left-Hand Junction Lab',
          descZh:
            '过一遍新加坡独有标志（Silver Zone、ERP、黄白锯齿线、斑马线黄球灯、交警与右舵手势），并在左行路口模拟器亲手推演让行优先级。',
          descEn:
            'Master SG-unique signs (Silver Zone, Belisha beacons, zig-zags, RHD hand signals) and test right-of-way in the interactive LHT simulator.',
          actionZh: '进入左行实验室',
          actionEn: 'Launch LHT Labs',
          onGo: () => onNavigate('labs'),
        },
        {
          id: 'cram-4',
          durationBadge: '45 MIN',
          titleZh: '第四步：CDC/BBDC/SSDC 考场实机界面 50 题模考验血',
          titleEn: 'Step 4: Pass 50Q Mock Exam (>=46/50) in Driving Centre Classic UI',
          descZh:
            '切换到「考场触摸屏实机模式」完成至少2套模考（50题错≤4题即稳）。所有错题会自动进入SM-2错题本，考前清零即可上考场！',
          descEn:
            'Take 2 full 50Q/50Min papers in Driving Centre Touch-Screen mode targeting >=46/50 (92%+), then clear any auto-captured mistakes.',
          actionZh: '进入全真模拟考场',
          actionEn: 'Start 50Q Mock Exam',
          onGo: () => onNavigate('exam'),
        },
      ];
    }

    return [
      {
        id: '3d-1',
        durationBadge: 'DAY 1',
        titleZh: 'Day 1：换证资格材料自查 + Part 1 标志标线法规全覆盖',
        titleEn: 'Day 1: Conversion Document Check + Part 1 Signs, Markings & Laws',
        descZh:
          '核对准证/驾照翻译件/预约流程，系统刷完前5大分类（强制禁令标志、警告指示标志、标线巴士道、信号灯手势、DIPS记分法规）。',
        descEn:
          'Verify conversion eligibility & translation checklist, then complete Syllabus Categories 1–5.',
        actionZh: '开始第1分类刷题',
        actionEn: 'Practice Part 1',
        onGo: () =>
          onLaunchPractice({
            mode: 'category',
            category: 'road-signs-mandatory-prohibitory',
          }),
      },
      {
        id: '3d-2',
        durationBadge: 'DAY 2 AM',
        titleZh: 'Day 2 上午：左行交互实验室 + Part 2 驾驶优先权与险情全刷',
        titleEn: 'Day 2 AM: LHT Simulators + Part 2 Right-of-Way, Expressways & Hazards',
        descZh:
          '先玩转左行路口模拟器与巴士道时钟检测器，再刷完后5大分类（靠左超车、路口交通圈、快速公路隧道、2秒/4秒水滑防御、老司机防坑）。',
        descEn:
          'Run all 4 interactive LHT labs, then complete Syllabus Categories 6–10.',
        actionZh: '开始靠左与路口刷题',
        actionEn: 'Practice Part 2',
        onGo: () =>
          onLaunchPractice({
            mode: 'category',
            category: 'junctions-right-of-way-roundabouts',
          }),
      },
      {
        id: '3d-3',
        durationBadge: 'DAY 2 PM',
        titleZh: 'Day 2 下午：考场高频真题还原 + 错题三连对斩题清零',
        titleEn: 'Day 2 PM: Real-Exam Recall Bank + 3-Streak Mistake Elimination',
        descZh:
          '刷穿全部高频真题还原卷，并在智能错题本完成艾宾浩斯记忆复习，将顽固错题全部连对3次斩落马下。',
        descEn:
          'Complete the Exam-Recall edge-case set and clear your SM-2 Mistake Notebook.',
        actionZh: '刷高频真题还原',
        actionEn: 'Drill Exam Recalls',
        onGo: () => onLaunchPractice({ mode: 'exam-recall' }),
      },
      {
        id: '3d-4',
        durationBadge: 'DAY 3',
        titleZh: 'Day 3：基准套卷 + 老司机地狱防坑卷 双双稳定 48+/50',
        titleEn: 'Day 3: Score 48+/50 on Benchmark Papers & CN-Driver Killer Exam',
        descZh:
          '用官方英文或华文模式（配合考场实机UI）连续拿下48分以上，预留充裕容错空间，轻松一次拿证转换QDL！',
        descEn:
          'Achieve 48+/50 consistently in official language mode before sitting your test at CDC, BBDC, or SSDC.',
        actionZh: '挑战老司机防坑模考',
        actionEn: 'Take Mock Exam',
        onGo: () => onNavigate('exam'),
      },
    ];
  }, [studyPlanMode, onNavigate, onLaunchPractice]);

  const gaugePercent = Math.min(100, Math.round((readiness.predictedScore / 50) * 100));
  const strokeDashoffset = 283 - (283 * gaugePercent) / 100;

  return (
    <div className="space-y-6">
      {/* Hero Readiness & Action Dashboard */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-slate-50/70 to-red-50/40 p-6 shadow-xs dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-red-950/20 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          {/* Left Text & Quick Actions */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600/10 px-3 py-1 text-xs font-extrabold text-red-700 dark:bg-red-500/20 dark:text-red-300">
                <Sparkles className="h-3.5 w-3.5" />
                {uiText(
                  langMode,
                  '新加坡 BTT 90% 及格线（45/50）通关引擎',
                  'Singapore BTT 90% Pass (45/50) Mastery Engine'
                )}
              </span>

              <button
                type="button"
                onClick={onOpenSettings}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 hover:border-red-300 hover:text-red-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                <Calendar className="h-3.5 w-3.5 text-red-500" />
                {daysUntilExam !== null
                  ? daysUntilExam > 0
                    ? uiText(
                        langMode,
                        `距 BTT 考试还有 ${daysUntilExam} 天`,
                        `${daysUntilExam}d until BTT exam`
                      )
                    : daysUntilExam === 0
                    ? uiText(langMode, '今天考试！稳住必过！', 'Exam Day Today — Good Luck!')
                    : uiText(langMode, `考试日期：${examDate}`, `Exam date: ${examDate}`)
                  : uiText(langMode, '设置考试日期倒计时', 'Set Exam Date')}
              </button>
            </div>

            <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {langMode === 'en'
                ? 'Ace the Singapore Basic Theory Test & Convert Your PRC Licence'
                : '中国驾照转新加坡驾照 · 新加坡 BTT 基本理论一战通关'}
            </h1>

            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {langMode === 'en'
                ? `Built specifically for Class C1/C2 drivers & SG learners: ${ALL_QUESTIONS.length} bilingual exam-grade MCQs, ${VISUAL_CATALOG.length} LTA vector signs & left-hand traffic diagrams, SM-2 spaced repetition, and an authentic 50Q/50Min CDC/BBDC/SSDC test-kiosk simulator.`
                : `专为中国 C1/C2 驾照换领新加坡驾照考生与本地学车学员打造：收录 ${ALL_QUESTIONS.length} 道中英双语全真精选题、${VISUAL_CATALOG.length} 幅左行矢量路标与路口图解、艾宾浩斯三连对斩错题引擎，以及 1:1 还原 CDC / BBDC / SSDC 考场触摸屏的 50 题模拟系统。`}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('bootcamp')}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 px-4 py-2.5 text-sm font-black text-white shadow-sm shadow-red-600/25 hover:from-red-700 hover:to-orange-700 transition-all"
              >
                <Zap className="h-4 w-4 shrink-0 fill-current text-amber-300" />
                <span>
                  {uiText(
                    langMode,
                    '3H 极速通关特训营（换证考生推荐）',
                    '3H Express Pass Bootcamp (Recommended)'
                  )}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('exam')}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 transition-all"
              >
                <ClipboardCheck className="h-4 w-4" />
                <span>{uiText(langMode, '50 题全真模考', '50Q Mock Exam')}</span>
              </button>

              <button
                type="button"
                onClick={() => onLaunchPractice({ mode: 'golden-120' })}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm font-bold text-amber-900 hover:bg-amber-100 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-200 transition-all"
              >
                <Award className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <span>
                  {uiText(langMode, '黄金 120 母题精选', 'Golden 120 Core')}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onLaunchPractice({ mode: 'cn-traps' })}
                className="inline-flex items-center gap-2 rounded-xl border border-orange-300 bg-orange-50 px-4 py-2.5 text-sm font-bold text-orange-800 hover:bg-orange-100 dark:border-orange-700/60 dark:bg-orange-950/40 dark:text-orange-200 transition-all"
              >
                <AlertTriangle className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                <span>
                  {uiText(
                    langMode,
                    `老司机防坑 (${cnTrapCount})`,
                    `CN Traps (${cnTrapCount})`
                  )}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onLaunchPractice({ mode: 'exam-recall' })}
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-300 bg-indigo-50 px-4 py-2.5 text-sm font-bold text-indigo-800 hover:bg-indigo-100 dark:border-indigo-700/60 dark:bg-indigo-950/40 dark:text-indigo-200 transition-all"
              >
                <Award className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                <span>
                  {uiText(
                    langMode,
                    `高频真题 (${recallCount})`,
                    `Exam Recalls (${recallCount})`
                  )}
                </span>
              </button>
            </div>
          </div>

          {/* Right Readiness Gauge & Mini Stats */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {/* Circular Predicted Score Card */}
            <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200/90 bg-white p-4 text-center shadow-2xs dark:border-slate-800 dark:bg-slate-950/70">
              <div className="relative h-32 w-32">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-slate-100 dark:text-slate-800"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray="283"
                    strokeDashoffset={strokeDashoffset}
                    className={`transition-all duration-700 ${
                      readiness.predictedScore >= 45
                        ? 'text-emerald-500'
                        : readiness.predictedScore >= 40
                        ? 'text-amber-500'
                        : 'text-red-500'
                    }`}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {langMode === 'en' ? 'Predicted' : '预测得分'}
                  </span>
                  <div className="flex items-baseline gap-0.5">
                    <span className="text-3xl font-black text-slate-900 dark:text-white">
                      {readiness.practicedCount === 0 && state.examHistory.length === 0
                        ? '--'
                        : readiness.predictedScore}
                    </span>
                    <span className="text-xs font-bold text-slate-400">/50</span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                    {langMode === 'en' ? 'Pass: 45/50' : '及格线 45分'}
                  </span>
                </div>
              </div>

              <div className="mt-2">
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    readiness.readinessLabel === 'ready'
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : readiness.readinessLabel === 'borderline'
                      ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {readiness.readinessLabel === 'ready'
                    ? uiText(langMode, '稳过 90% 通关水平', 'Exam Ready (90%+)')
                    : readiness.readinessLabel === 'borderline'
                    ? uiText(langMode, '43-45分临界区·需清错题', 'Near Threshold — Drill Mistakes')
                    : readiness.readinessLabel === 'building'
                    ? uiText(langMode, '题感积累中', 'Building Mastery')
                    : uiText(langMode, '做几道题开启预测', 'Start Practicing to Predict')}
                </span>
              </div>
            </div>

            {/* 3 Stacked Quick Stat Tiles */}
            <div className="flex flex-col justify-between gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('practice')}
                className="flex items-center justify-between rounded-xl border border-slate-200/90 bg-white p-3 text-left hover:border-red-300 dark:border-slate-800 dark:bg-slate-950/70 transition-colors"
              >
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {uiText(langMode, '已刷覆盖 · 正确率', 'Practiced · Accuracy')}
                  </p>
                  <p className="mt-0.5 text-base font-black text-slate-900 dark:text-white">
                    {readiness.practicedCount} / {ALL_QUESTIONS.length}
                    <span className="ml-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      ({Math.round(readiness.overallAccuracy * 100)}%)
                    </span>
                  </p>
                </div>
                <Target className="h-5 w-5 text-red-500" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('mistakes')}
                className="flex items-center justify-between rounded-xl border border-slate-200/90 bg-white p-3 text-left hover:border-red-300 dark:border-slate-800 dark:bg-slate-950/70 transition-colors"
              >
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {uiText(langMode, '待斩错题 · 今日SM-2', 'Mistakes · SM-2 Due')}
                  </p>
                  <p className="mt-0.5 text-base font-black text-slate-900 dark:text-white">
                    {activeMistakeIds.length}{' '}
                    <span className="text-xs font-medium text-slate-500">
                      {langMode === 'en' ? 'active' : '道错题'}
                    </span>{' '}
                    ·{' '}
                    <span className="text-rose-600 dark:text-rose-400">
                      {dueSm2Ids.length} {langMode === 'en' ? 'due' : '待复习'}
                    </span>
                  </p>
                </div>
                <Brain className="h-5 w-5 text-rose-500" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('exam')}
                className="flex items-center justify-between rounded-xl border border-slate-200/90 bg-white p-3 text-left hover:border-red-300 dark:border-slate-800 dark:bg-slate-950/70 transition-colors"
              >
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {uiText(langMode, '模考最高 · 连续学习', 'Best Exam · Streak')}
                  </p>
                  <p className="mt-0.5 text-base font-black text-slate-900 dark:text-white">
                    {bestExamScore !== null ? `${bestExamScore}/50` : '--/50'} ·{' '}
                    <span className="text-amber-600 dark:text-amber-400">
                      {streakDays} {langMode === 'en' ? 'd' : '天'}
                    </span>
                  </p>
                </div>
                <Flame className="h-5 w-5 text-amber-500" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Study Planner (2-Hour Pre-Exam Cram vs 3-Day Mastery Plan) */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-amber-500" />
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {uiText(
                  langMode,
                  '中国驾照换证 · 定制通关路线图',
                  'Guided BTT Pass Roadmap for PRC Licence Holders'
                )}
              </h2>
            </div>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {uiText(
                langMode,
                '新加坡 BTT 要求答对 45/50 (90%) 且全面采用靠左通行规则！按以下 4 步针对性攻克核心差异点：',
                'SG BTT requires 90% (max 5 mistakes) in Left-Hand Traffic. Follow these 4 steps:'
              )}
            </p>
          </div>

          <div className="flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-950">
            <button
              type="button"
              onClick={() => setStudyPlanMode('2h-cram')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                studyPlanMode === '2h-cram'
                  ? 'bg-white text-red-600 shadow-xs dark:bg-slate-800 dark:text-red-400'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              ⚡ {langMode === 'en' ? '2-Hour Pre-Exam Cram' : '考前2小时速记路线'}
            </button>
            <button
              type="button"
              onClick={() => setStudyPlanMode('3d-mastery')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                studyPlanMode === '3d-mastery'
                  ? 'bg-white text-red-600 shadow-xs dark:bg-slate-800 dark:text-red-400'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              📅 {langMode === 'en' ? '3-Day Mastery Plan' : '3天稳拿48+分路线'}
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-3.5 md:grid-cols-2">
          {planSteps.map((step) => {
            const done = completedPlanSteps.includes(step.id);
            return (
              <div
                key={step.id}
                className={`flex flex-col justify-between rounded-2xl border p-4 transition-all ${
                  done
                    ? 'border-emerald-300/80 bg-emerald-50/40 dark:border-emerald-800/60 dark:bg-emerald-950/20'
                    : 'border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-950/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-slate-900 px-2 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-slate-800 dark:text-amber-300">
                      {step.durationBadge}
                    </span>
                    <button
                      type="button"
                      onClick={() => togglePlanStep(step.id)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold transition-colors ${
                        done
                          ? 'bg-emerald-600 text-white'
                          : 'border border-slate-300 bg-white text-slate-600 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>
                        {done
                          ? langMode === 'en'
                            ? 'Completed'
                            : '已完成'
                          : langMode === 'en'
                          ? 'Mark Done'
                          : '打卡完成'}
                      </span>
                    </button>
                  </div>

                  <h3 className="mt-2.5 text-sm font-extrabold text-slate-900 dark:text-white sm:text-base">
                    {langMode === 'en' ? step.titleEn : step.titleZh}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {langMode === 'en' ? step.descEn : step.descZh}
                  </p>
                </div>

                <div className="mt-3.5 pt-2 border-t border-slate-200/60 dark:border-slate-800/70">
                  <button
                    type="button"
                    onClick={step.onGo}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                  >
                    <span>{langMode === 'en' ? step.actionEn : step.actionZh}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Feature Quick-Access Portals */}
      <section className="grid gap-4 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => onNavigate('signs')}
          className="group flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-2xs hover:border-red-300 dark:border-slate-800 dark:bg-slate-900 transition-all"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-red-600 dark:text-white dark:group-hover:text-red-400">
              {uiText(
                langMode,
                `${VISUAL_CATALOG.length} 幅新加坡路标图鉴 + 认标闪电战`,
                `${VISUAL_CATALOG.length} SG Signs Encyclopedia & Quiz`
              )}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {langMode === 'en'
                ? 'Mandatory, prohibitory, warning, Silver/School zones, bus lanes & RHD police/driver signals.'
                : '涵盖蓝圈强制、红圈禁令、三角警告、黄白锯齿线、巴士道与右舵手势，支持极速认标测验。'}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('handbook')}
          className="group flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-2xs hover:border-red-300 dark:border-slate-800 dark:bg-slate-900 transition-all"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-red-600 dark:text-white dark:group-hover:text-red-400">
              {uiText(
                langMode,
                '中国驾照换证全流程 SOP + 三语词典',
                'CN→SG Conversion SOP & Cram Sheet'
              )}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {langMode === 'en'
                ? 'SPF conversion checklist, CDC/BBDC/SSDC comparison, printable 2h cheat sheet & 65+ term glossary.'
                : '翻译件要求、三大驾校开户对比、SPF交警网申流程、P牌规则、2小时打印速记表与三语驾考词典。'}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('labs')}
          className="group flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-2xs hover:border-red-300 dark:border-slate-800 dark:bg-slate-900 transition-all"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
            <FlaskConical className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-red-600 dark:text-white dark:group-hover:text-red-400">
              {uiText(
                langMode,
                '4 大左行交互驾驶实验室',
                '4 Interactive Left-Hand Traffic Labs'
              )}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {langMode === 'en'
                ? 'Interactive LHT junction simulator, Bus Lane live clock checker, 2s/4s braking lab & colour check.'
                : '左行路口与顺时针环岛沙盘、巴士道实时时间判定器、2秒/4秒雨天制动距离实验与色觉DIPS自测。'}
            </p>
          </div>
        </button>
      </section>

      {/* 10-Category Syllabus Mastery Breakdown */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              {uiText(
                langMode,
                '官方 BTD 十大考纲模块掌握度',
                '10-Category Official Syllabus Mastery Matrix'
              )}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {uiText(
                langMode,
                '点击任一模块立即进入对应分类专项训练（标注「老司机高危」的模块务必重点攻克）',
                'Click any category to launch focused practice. Categories flagged Critical are top CN→SG traps.'
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onLaunchPractice({ mode: 'all' })}
            className="text-xs font-bold text-red-600 hover:underline dark:text-red-400"
          >
            {uiText(langMode, `浏览全部 ${ALL_QUESTIONS.length} 题 →`, `Browse all ${ALL_QUESTIONS.length} questions →`)}
          </button>
        </div>

        <div className="mt-4 grid gap-3.5 md:grid-cols-2">
          {CATEGORIES.map((cat) => {
            const catQuestions = QUESTIONS_BY_CATEGORY[cat.id] ?? [];
            const total = catQuestions.length;
            let practiced = 0;
            let attemptsSum = 0;
            let correctSum = 0;

            for (const q of catQuestions) {
              const rec = state.records[q.id];
              if (rec && rec.attempts > 0) {
                practiced += 1;
                attemptsSum += rec.attempts;
                correctSum += rec.correctCount;
              }
            }

            const progressPct = total > 0 ? Math.round((practiced / total) * 100) : 0;
            const accPct = attemptsSum > 0 ? Math.round((correctSum / attemptsSum) * 100) : null;

            return (
              <div
                key={cat.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 p-4 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/40 dark:hover:border-slate-700 transition-all"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-xs font-extrabold ${cat.accentBg} ${cat.accentText} ${cat.accentBorder}`}
                      >
                        {cat.code}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400">
                        {cat.btdChapters} · ~{cat.examWeight}/50
                      </span>
                    </div>

                    {cat.cnDangerLevel === 'critical' && (
                      <span className="rounded-full bg-red-500/10 px-2 py-0.5 text-[10px] font-bold text-red-600 dark:bg-red-500/20 dark:text-red-300">
                        {langMode === 'en' ? 'Critical CN Trap' : '老司机高危反直觉'}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 text-sm font-extrabold text-slate-900 dark:text-white">
                    {langMode === 'en'
                      ? cat.title.en
                      : langMode === 'zh'
                      ? cat.title.zh
                      : `${cat.title.zh} · ${cat.title.en}`}
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {langMode === 'en' ? cat.description.en : cat.description.zh}
                  </p>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-600 dark:text-slate-300">
                      {practiced} / {total} {langMode === 'en' ? 'practiced' : '已练'} ({progressPct}%)
                    </span>
                    <span
                      className={`font-bold ${
                        accPct === null
                          ? 'text-slate-400'
                          : accPct >= 90
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : accPct >= 80
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {accPct === null
                        ? langMode === 'en'
                          ? 'No attempts yet'
                          : '尚未作答'
                        : `${langMode === 'en' ? 'Accuracy' : '正确率'} ${accPct}%`}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-red-600 transition-all"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onLaunchPractice({
                          mode: 'category',
                          category: cat.id as CategoryId,
                        })
                      }
                      className="shrink-0 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-600 dark:bg-slate-800 dark:hover:bg-red-600 transition-colors"
                    >
                      {langMode === 'en' ? 'Practice' : '专项开刷'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

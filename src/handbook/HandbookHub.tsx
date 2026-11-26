import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Clock,
  DollarSign,
  ExternalLink,
  Eye,
  EyeOff,
  FileCheck2,
  Flame,
  Languages,
  Lightbulb,
  MapPin,
  Printer,
  RotateCcw,
  Search,
  ShieldAlert,
  Sparkles,
  Zap,
} from 'lucide-react';
import type { CategoryId, LocalizedText } from '../types/schema';
import { BTD_CHAPTERS } from './btdChapters';
import { CHINA_VS_SG_COMPARISONS } from './chinaVsSgMatrix';
import { CONVERSION_STEPS, DRIVING_CENTRES } from './conversionSteps';
import { NIGHT_BEFORE_CRAM_SHEET } from './cramSheet';
import { TERM_GLOSSARY } from './termGlossary';
import type { DangerLevel, GlossaryDomain, LangMode } from './types';

export interface HandbookHubProps {
  langMode: LangMode;
  onStartCategoryPractice?: (cat: CategoryId) => void;
}

type HandbookTabId = 'conversion' | 'matrix' | 'cram' | 'btd' | 'glossary';

const CHECKLIST_STORAGE_KEY = 'open-sg-btt:conversion-checklist-v1';
const MASTERED_CMP_STORAGE_KEY = 'open-sg-btt:mastered-comparisons-v1';

const renderText = (
  text: LocalizedText,
  langMode: LangMode,
  secondaryClassName = 'block text-xs opacity-75 mt-0.5 font-normal'
): React.ReactNode => {
  if (langMode === 'zh') return text.zh;
  if (langMode === 'en') return text.en;
  return (
    <>
      <span>{text.zh}</span>
      <span className={secondaryClassName}>{text.en}</span>
    </>
  );
};

const uiLabel = (zh: string, en: string, langMode: LangMode): string => {
  if (langMode === 'zh') return zh;
  if (langMode === 'en') return en;
  return `${zh} · ${en}`;
};

export const HandbookHub: React.FC<HandbookHubProps> = ({
  langMode,
  onStartCategoryPractice,
}) => {
  const [activeTab, setActiveTab] = useState<HandbookTabId>('conversion');

  // --- Tab 1: Conversion SOP & Eligibility Audit state ---
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });
  const [passType, setPassType] = useState<'ep_dp_stp' | 'wp_spass' | 'pr_sc' | 'visitor'>('ep_dp_stp');
  const [prcClass, setPrcClass] = useState<'C1' | 'C2'>('C1');
  const [licenceTiming, setLicenceTiming] = useState<'before_pass' | 'after_6m' | 'after_short'>('before_pass');

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedItems]);

  // --- Tab 2: CN vs SG Matrix state ---
  const [dangerFilter, setDangerFilter] = useState<'all' | DangerLevel>('all');
  const [matrixSearch, setMatrixSearch] = useState('');
  const [masteredCards, setMasteredCards] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(MASTERED_CMP_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(MASTERED_CMP_STORAGE_KEY, JSON.stringify(masteredCards));
    } catch {
      // Ignore storage quota errors
    }
  }, [masteredCards]);

  // --- Tab 3: Cram Sheet state ---
  const [quizMaskMode, setQuizMaskMode] = useState(false);
  const [revealedCells, setRevealedCells] = useState<Record<string, boolean>>({});
  const [signalFilter, setSignalFilter] = useState<'all' | 'police' | 'driver'>('all');

  // --- Tab 4: BTD Syllabus Chapters state ---
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({
    'btd-ch-01': true,
    'btd-ch-06': true,
    'btd-ch-09': true,
  });
  const [chapterQuery, setChapterQuery] = useState('');

  // --- Tab 5: Trilingual Glossary state ---
  const [glossarySearch, setGlossarySearch] = useState('');
  const [glossaryDomain, setGlossaryDomain] = useState<'all' | GlossaryDomain>('all');

  // Computed checklist progress
  const allChecklistIds = useMemo(
    () => CONVERSION_STEPS.flatMap((s) => s.checklistItems.map((c) => c.id)),
    []
  );
  const completedCount = allChecklistIds.filter((id) => checkedItems[id]).length;
  const progressPct = Math.round((completedCount / Math.max(1, allChecklistIds.length)) * 100);

  const toggleCheck = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Filtered Matrix cards
  const filteredMatrix = useMemo(() => {
    const q = matrixSearch.trim().toLowerCase();
    return CHINA_VS_SG_COMPARISONS.filter((item) => {
      if (dangerFilter !== 'all' && item.dangerLevel !== dangerFilter) return false;
      if (!q) return true;
      return (
        item.title.zh.toLowerCase().includes(q) ||
        item.title.en.toLowerCase().includes(q) ||
        item.sgRule.zh.toLowerCase().includes(q) ||
        item.sgRule.en.toLowerCase().includes(q) ||
        item.chinaRule.zh.toLowerCase().includes(q) ||
        item.memoryHook.zh.toLowerCase().includes(q)
      );
    });
  }, [dangerFilter, matrixSearch]);

  // Filtered BTD chapters
  const filteredChapters = useMemo(() => {
    const q = chapterQuery.trim().toLowerCase();
    if (!q) return BTD_CHAPTERS;
    return BTD_CHAPTERS.filter(
      (ch) =>
        ch.title.zh.toLowerCase().includes(q) ||
        ch.title.en.toLowerCase().includes(q) ||
        ch.subtitle.zh.toLowerCase().includes(q) ||
        ch.subtitle.en.toLowerCase().includes(q) ||
        ch.keyPoints.some(
          (kp) =>
            kp.heading.zh.toLowerCase().includes(q) ||
            kp.heading.en.toLowerCase().includes(q) ||
            kp.body.zh.toLowerCase().includes(q) ||
            kp.body.en.toLowerCase().includes(q)
        )
    );
  }, [chapterQuery]);

  // Filtered Glossary
  const filteredGlossary = useMemo(() => {
    const q = glossarySearch.trim().toLowerCase();
    return TERM_GLOSSARY.filter((t) => {
      if (glossaryDomain !== 'all' && t.domain !== glossaryDomain) return false;
      if (!q) return true;
      return (
        t.sgEnglish.toLowerCase().includes(q) ||
        t.sgMandarin.toLowerCase().includes(q) ||
        t.cnMainland.toLowerCase().includes(q) ||
        t.examNote.zh.toLowerCase().includes(q) ||
        t.examNote.en.toLowerCase().includes(q)
      );
    });
  }, [glossarySearch, glossaryDomain]);

  // Eligibility Verdict computation
  const eligibilityVerdict = useMemo(() => {
    const targetClass =
      passType === 'wp_spass'
        ? prcClass === 'C1'
          ? 'Class 3C (Manual & Auto Cars)'
          : 'Class 3CA (Auto Cars Only)'
        : prcClass === 'C1'
          ? 'Class 3 (Manual & Auto Cars + LGV <=2,500kg)'
          : 'Class 3A (Auto Cars + Auto LGV <=2,500kg)';

    if (passType === 'visitor') {
      return {
        status: 'info' as const,
        headline: {
          zh: '短期访客无需（亦不可）换领新加坡本地驾照',
          en: 'Short-Term Visitors Do Not Convert — Drive on Valid PRC Licence + SG Translation',
        },
        detail: {
          zh: '停留不足 12 个月的短期访客可凭有效中国实体驾照原件 + 新加坡注册翻译公司出具的英文翻译件合法驾车（注意：某宝“国际驾照小白本”在新加坡无效！）。',
          en: 'Visitors staying <12 months may drive using a valid physical PRC licence + an official English translation issued by a Singapore-registered translation company (online "IDL white booklets" are invalid!).',
        },
      };
    }

    if (licenceTiming === 'after_short') {
      return {
        status: 'blocked' as const,
        headline: {
          zh: '高风险拒批：获批新加坡准证后短期回国突击考证不符合换证条件！',
          en: 'Ineligible for Direct Conversion: Holiday "Licence Tourism" (<6 Months Stay) Is Rejected',
        },
        detail: {
          zh: 'SPF 严格要求：若中国驾照是在首次取得新加坡长期准证/PR 之后考取，必须证明考证期间在华连续 12 个月内实际居住满 6 个月。否则需在新加坡三大驾校从头报读 BTT + FTT + 路考课程。',
          en: 'SPF requires proof of at least 6 months physical stay in China within a 12-month window if your PRC licence was obtained AFTER your first SG pass/PR. Otherwise, you must enrol as a local learner (BTT + FTT + Practical).',
        },
      };
    }

    const deadlineZh =
      passType === 'pr_sc'
        ? '新获批 PR / 公民须在身份获批后【3 个月内】完成换证'
        : '长期准证持有人须在首次入境【12 个月内】完成换证方可继续驾车';
    const deadlineEn =
      passType === 'pr_sc'
        ? 'New PRs / Citizens must convert within 3 MONTHS of status grant'
        : 'Long-term pass holders must convert within 12 MONTHS of first arrival to continue driving';

    const extraDocZh =
      licenceTiming === 'after_6m'
        ? '（请务必备齐国家移民管理局出入境记录 PDF + 在华至少 6 个月在职/在读/社保税单证明！）'
        : '（标准丝滑通道：请备好移民局出入境记录 PDF 佐证首次入境时间！）';
    const extraDocEn =
      licenceTiming === 'after_6m'
        ? ' (Bring official PRC Exit-Entry PDF + employment/university proof of >=6 months physical stay in China!)'
        : ' (Standard smooth path: download official PRC Exit-Entry PDF to prove first SG arrival date!)';

    return {
      status: 'eligible' as const,
      headline: {
        zh: `符合直接换证条件！目标准驾等级：${targetClass}`,
        en: `Eligible for Direct BTT-Only Conversion -> ${targetClass}`,
      },
      detail: {
        zh: `${deadlineZh}${extraDocZh} 换证仅需考过 1 门 BTT（>=45/50）+ 缴 S$50 规费；换出后首年须贴三角 P 牌且扣分不得超过 12 分（13分吊销）。`,
        en: `${deadlineEn}${extraDocEn} Only BTT (>=45/50) + S$50 QDL fee required; remember 1-year mandatory P-plate & >12 points (13+) revocation rule after conversion!`,
      },
    };
  }, [passType, prcClass, licenceTiming]);

  const tabs: {
    id: HandbookTabId;
    icon: React.ReactNode;
    zh: string;
    en: string;
    badge?: string;
  }[] = [
    {
      id: 'conversion',
      icon: <ClipboardCheck className="w-4 h-4" />,
      zh: '中国驾照换证 SOP',
      en: 'CN->SG Conversion SOP',
      badge: `${completedCount}/${allChecklistIds.length}`,
    },
    {
      id: 'matrix',
      icon: <Flame className="w-4 h-4" />,
      zh: '中新肌肉记忆反转矩阵',
      en: 'CN vs SG Flip Matrix',
      badge: `${CHINA_VS_SG_COMPARISONS.length}`,
    },
    {
      id: 'cram',
      icon: <Zap className="w-4 h-4" />,
      zh: '考前2小时速记表',
      en: '2-Hour Pre-Exam Cram Sheet',
      badge: 'PRINT',
    },
    {
      id: 'btd',
      icon: <BookOpen className="w-4 h-4" />,
      zh: '官方BTD 12章精讲',
      en: '12-Ch BTD Study Guide',
      badge: '12 Ch',
    },
    {
      id: 'glossary',
      icon: <Languages className="w-4 h-4" />,
      zh: '三语驾考术语词典',
      en: 'Trilingual Glossary',
      badge: `${TERM_GLOSSARY.length}`,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Hero & Tab Switcher */}
      <div className="bg-gradient-to-br from-rose-600 via-red-600 to-amber-600 text-white rounded-2xl p-6 shadow-lg no-print">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold tracking-wide uppercase mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {uiLabel(
                  '2025/2026 新加坡交警 SPF & 公路法典权威核验',
                  '2025/2026 SPF & Highway Code Verified',
                  langMode
                )}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              {renderText(
                {
                  zh: '中国驾照换新加坡驾照全攻略 & 考前突击宝典',
                  en: 'China-to-SG Licence Conversion & BTT Cram Handbook',
                },
                langMode,
                'block text-sm md:text-base text-white/85 font-medium mt-1'
              )}
            </h1>
          </div>

          <div className="bg-black/20 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/15 shrink-0">
            <div className="text-xs text-white/80">
              {uiLabel('换证清单完成度', 'Conversion SOP Progress', langMode)}
            </div>
            <div className="flex items-center gap-3 mt-1">
              <div className="w-28 h-2 bg-white/25 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-300 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="text-sm font-bold">{progressPct}%</span>
            </div>
          </div>
        </div>

        {/* 5-Tab Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 mt-6">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-left text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-white text-red-700 shadow-md scale-[1.01]'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span className="shrink-0">{tab.icon}</span>
                  <span className="truncate">
                    {langMode === 'en' ? tab.en : tab.zh}
                  </span>
                </span>
                {tab.badge && (
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold shrink-0 ${
                      isActive ? 'bg-red-100 text-red-700' : 'bg-black/25 text-white/90'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* =================================================================== */}
      {/* TAB 1: CN -> SG CONVERSION SOP + ELIGIBILITY AUDIT + DRIVING CENTRES */}
      {/* =================================================================== */}
      {activeTab === 'conversion' && (
        <div className="space-y-6">
          {/* Interactive 30-Second Eligibility Self-Audit */}
          <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 md:p-6 shadow-sm">
            <div className="flex items-center justify-between gap-3 flex-wrap mb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {renderText(
                      {
                        zh: '30 秒换证资格与准驾等级自测器',
                        en: '30-Second Conversion Eligibility & Class Self-Audit',
                      },
                      langMode
                    )}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCheckedItems({})}
                className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {uiLabel('重置勾选进度', 'Reset Checklist', langMode)}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                  {uiLabel('1. 新加坡身份/准证类型', '1. Singapore Pass / Status', langMode)}
                </label>
                <select
                  value={passType}
                  onChange={(e) => setPassType(e.target.value as typeof passType)}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white"
                >
                  <option value="ep_dp_stp">EP / ONE Pass / DP / LTVP / Student Pass</option>
                  <option value="wp_spass">S Pass / Work Permit (3C / 3CA rule)</option>
                  <option value="pr_sc">New PR / New Citizen (3-month deadline!)</option>
                  <option value="visitor">Short-Term Visitor (&lt; 12 months)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                  {uiLabel('2. 中国驾驶证准驾车型', '2. PRC Driving Licence Class', langMode)}
                </label>
                <select
                  value={prcClass}
                  onChange={(e) => setPrcClass(e.target.value as 'C1' | 'C2')}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white"
                >
                  <option value="C1">C1 小型汽车（手动挡 + 自动挡）</option>
                  <option value="C2">C2 小型自动挡汽车（仅自动挡）</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                  {uiLabel('3. 初次领证日期 vs 首张准证时间', '3. Licence Issue Timing', langMode)}
                </label>
                <select
                  value={licenceTiming}
                  onChange={(e) => setLicenceTiming(e.target.value as typeof licenceTiming)}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white"
                >
                  <option value="before_pass">初次领证早于首次获批新加坡准证/入境</option>
                  <option value="after_6m">拿准证后考取，但有在华12个月内住满6个月证明</option>
                  <option value="after_short">拿准证后请假回国短期（&lt;6个月）突击考取</option>
                </select>
              </div>
            </div>

            <div
              className={`rounded-xl p-4 border ${
                eligibilityVerdict.status === 'eligible'
                  ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100'
                  : eligibilityVerdict.status === 'blocked'
                    ? 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800 text-red-950 dark:text-red-100'
                    : 'bg-sky-50 dark:bg-sky-950/30 border-sky-200 dark:border-sky-800 text-sky-950 dark:text-sky-100'
              }`}
            >
              <div className="font-bold text-sm md:text-base flex items-center gap-2">
                {eligibilityVerdict.status === 'eligible' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />
                )}
                <span>{renderText(eligibilityVerdict.headline, langMode)}</span>
              </div>
              <p className="text-xs md:text-sm mt-1.5 opacity-90 leading-relaxed">
                {renderText(eligibilityVerdict.detail, langMode)}
              </p>
            </div>
          </section>

          {/* 7-Step Conversion SOP Timeline & Persistent Checkboxes */}
          <div className="space-y-4">
            {CONVERSION_STEPS.map((step) => {
              const stepDoneCount = step.checklistItems.filter((c) => checkedItems[c.id]).length;
              const isStepComplete = stepDoneCount === step.checklistItems.length;
              return (
                <article
                  key={step.id}
                  className={`bg-white dark:bg-slate-900 rounded-2xl border p-5 md:p-6 shadow-sm transition-colors ${
                    isStepComplete
                      ? 'border-emerald-300 dark:border-emerald-800'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                          isStepComplete
                            ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300'
                            : 'bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300'
                        }`}
                      >
                        {langMode === 'en' ? step.phaseBadge.en : step.phaseBadge.zh}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                        <Clock className="w-3.5 h-3.5" />
                        {langMode === 'en' ? step.estimatedTime.en : step.estimatedTime.zh}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-md">
                        <DollarSign className="w-3.5 h-3.5" />
                        {step.costEstimate}
                      </span>
                    </div>
                    {step.officialUrl && step.officialLinkLabel && (
                      <a
                        href={step.officialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        <span>
                          {langMode === 'en'
                            ? step.officialLinkLabel.en
                            : step.officialLinkLabel.zh}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-white">
                    {renderText(step.title, langMode)}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    {renderText(step.summary, langMode)}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs md:text-sm text-slate-700 dark:text-slate-300">
                    {step.keyPoints.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 shrink-0" />
                        <span>{renderText(pt, langMode)}</span>
                      </li>
                    ))}
                  </ul>

                  {step.pitfallWarning && (
                    <div className="mt-4 rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70 p-3.5 flex items-start gap-2.5 text-amber-950 dark:text-amber-200 text-xs md:text-sm">
                      <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      <div>{renderText(step.pitfallWarning, langMode)}</div>
                    </div>
                  )}

                  {/* Interactive Checkboxes */}
                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      {uiLabel('本步执行核对清单（自动保存）', 'Action Checklist (Auto-Saved)', langMode)}
                    </div>
                    {step.checklistItems.map((item) => {
                      const checked = !!checkedItems[item.id];
                      return (
                        <label
                          key={item.id}
                          className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                            checked
                              ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-800/60'
                              : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-700/60 hover:border-red-300'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleCheck(item.id)}
                            className="mt-1 w-4 h-4 accent-emerald-600 rounded shrink-0"
                          />
                          <div className="min-w-0">
                            <div
                              className={`text-xs md:text-sm font-semibold ${
                                checked
                                  ? 'line-through text-emerald-800 dark:text-emerald-300'
                                  : 'text-slate-900 dark:text-white'
                              }`}
                            >
                              {renderText(item.label, langMode)}
                            </div>
                            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                              {renderText(item.detail, langMode)}
                            </div>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>

          {/* 3 Authorised Driving Centres Comparison Table */}
          <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 md:p-6 shadow-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {renderText(
                    {
                      zh: '新加坡三大官方授权 BTT 考点横向对比（成绩全岛通用！）',
                      en: 'CDC vs BBDC vs SSDC Authorised BTT Centres Comparison',
                    },
                    langMode
                  )}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {DRIVING_CENTRES.map((dc) => (
                <div
                  key={dc.code}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 flex flex-col justify-between bg-slate-50/60 dark:bg-slate-800/40"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-lg bg-blue-600 text-white text-xs font-extrabold">
                        {dc.code}
                      </span>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {langMode === 'en' ? dc.region.en : dc.region.zh}
                      </span>
                    </div>
                    <h3 className="font-bold text-sm md:text-base text-slate-900 dark:text-white">
                      {renderText(dc.name, langMode)}
                    </h3>
                    <div className="flex items-start gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                      <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                      <div>
                        <div>{dc.address}</div>
                        <div className="text-slate-500 dark:text-slate-400 mt-0.5">
                          {renderText(dc.nearestMrt, langMode)}
                        </div>
                      </div>
                    </div>
                    <div className="text-xs text-slate-700 dark:text-slate-300 space-y-1.5 pt-2 border-t border-slate-200/70 dark:border-slate-700/70">
                      <div>
                        <strong className="text-slate-900 dark:text-white">
                          {uiLabel('开户方式：', 'Account: ', langMode)}
                        </strong>
                        {renderText(dc.accountOpening, langMode)}
                      </div>
                      <div>
                        <strong className="text-slate-900 dark:text-white">
                          {uiLabel('视力拍照：', 'Screening: ', langMode)}
                        </strong>
                        {renderText(dc.eyesightAndPhoto, langMode)}
                      </div>
                      <div>
                        <strong className="text-slate-900 dark:text-white">
                          {uiLabel('单次考费：', 'BTT Fee: ', langMode)}
                        </strong>
                        {dc.bttFee}
                      </div>
                      <div className="p-2.5 rounded-lg bg-blue-50/80 dark:bg-blue-950/30 text-blue-900 dark:text-blue-200">
                        {renderText(dc.bookingTip, langMode)}
                      </div>
                    </div>
                  </div>
                  <a
                    href={dc.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center justify-center gap-1.5 w-full py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800"
                  >
                    <span>{uiLabel(`访问 ${dc.code} 官网`, `Visit ${dc.code} Official Site`, langMode)}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 2: CHINA SUBJECT-1 VS SG BTT MUSCLE MEMORY FLIP MATRIX (28 CARDS) */}
      {/* =================================================================== */}
      {activeTab === 'matrix' && (
        <div className="space-y-5">
          {/* Controls Bar */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col md:flex-row gap-3 md:items-center justify-between shadow-sm">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', zh: `全部 (${CHINA_VS_SG_COMPARISONS.length})`, en: `All (${CHINA_VS_SG_COMPARISONS.length})` },
                  {
                    id: 'critical',
                    zh: `致命反转 (${CHINA_VS_SG_COMPARISONS.filter((c) => c.dangerLevel === 'critical').length})`,
                    en: 'Critical Flips',
                  },
                  {
                    id: 'high',
                    zh: `高频必考 (${CHINA_VS_SG_COMPARISONS.filter((c) => c.dangerLevel === 'high').length})`,
                    en: 'High-Yield',
                  },
                  {
                    id: 'medium',
                    zh: `实操防坑 (${CHINA_VS_SG_COMPARISONS.filter((c) => c.dangerLevel === 'medium').length})`,
                    en: 'Practical Traps',
                  },
                ] as const
              ).map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setDangerFilter(btn.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    dangerFilter === btn.id
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {langMode === 'en' ? btn.en : btn.zh}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={matrixSearch}
                onChange={(e) => setMatrixSearch(e.target.value)}
                placeholder={uiLabel('搜索红灯、掉头、黄格、巴士道...', 'Search red light, U-turn, bus lane...', langMode)}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs md:text-sm text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {/* Side-by-Side Comparison Cards */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {filteredMatrix.map((card) => {
              const isMastered = !!masteredCards[card.id];
              const badgeStyle =
                card.dangerLevel === 'critical'
                  ? 'bg-red-100 dark:bg-red-950/70 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800'
                  : card.dangerLevel === 'high'
                    ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800'
                    : 'bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800';

              return (
                <div
                  key={card.id}
                  className={`bg-white dark:bg-slate-900 rounded-2xl border p-5 shadow-sm flex flex-col justify-between transition-opacity ${
                    isMastered
                      ? 'border-emerald-300 dark:border-emerald-800 opacity-75'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold uppercase border ${badgeStyle}`}>
                          {card.dangerLevel === 'critical'
                            ? uiLabel('CRITICAL 致命反转', 'CRITICAL', langMode)
                            : card.dangerLevel === 'high'
                              ? uiLabel('HIGH 高频必考', 'HIGH TRAP', langMode)
                              : uiLabel('MEDIUM 细节注意', 'MEDIUM', langMode)}
                        </span>
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {langMode === 'en' ? card.topicTag.en : card.topicTag.zh}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setMasteredCards((prev) => ({ ...prev, [card.id]: !prev[card.id] }))
                        }
                        className={`text-xs px-2.5 py-1 rounded-lg font-semibold border transition-colors ${
                          isMastered
                            ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                            : 'bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:text-emerald-600'
                        }`}
                      >
                        {isMastered
                          ? uiLabel('已刻入DNA', 'Mastered', langMode)
                          : uiLabel('标记已掌握', 'Mark Got It', langMode)}
                      </button>
                    </div>

                    <h3 className="font-bold text-base text-slate-900 dark:text-white mb-3">
                      {renderText(card.title, langMode)}
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs md:text-sm">
                      <div className="rounded-xl bg-slate-100/90 dark:bg-slate-800/70 p-3 border border-slate-200/80 dark:border-slate-700">
                        <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
                          🇨🇳 {uiLabel('中国大陆（旧肌肉记忆）', 'Mainland China Habit', langMode)}
                        </div>
                        <div className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                          {renderText(card.chinaRule, langMode)}
                        </div>
                      </div>

                      <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 p-3 border border-emerald-200 dark:border-emerald-800/70">
                        <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 uppercase mb-1">
                          🇸🇬 {uiLabel('新加坡 BTT 铁律（正确选法）', 'Singapore Official Rule', langMode)}
                        </div>
                        <div className="text-slate-900 dark:text-emerald-50 font-medium leading-relaxed whitespace-pre-line">
                          {renderText(card.sgRule, langMode)}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div className="flex items-start gap-2 text-xs text-amber-800 dark:text-amber-300 bg-amber-50/90 dark:bg-amber-950/40 px-3 py-2 rounded-xl flex-1">
                      <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      <span className="font-semibold">{renderText(card.memoryHook, langMode)}</span>
                    </div>

                    {onStartCategoryPractice && (
                      <button
                        type="button"
                        onClick={() => onStartCategoryPractice(card.relatedCategory)}
                        className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900/60 text-xs font-bold shrink-0"
                      >
                        <span>{uiLabel('刷此类真题', 'Practice Qs', langMode)}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 3: 2-HOUR PRE-EXAM CRAM SHEET + PRINT + QUIZ MASK MODE          */}
      {/* =================================================================== */}
      {activeTab === 'cram' && (
        <div className="space-y-6">
          {/* Strategy Banner & Print / Self-Test Toolbar */}
          <div className="bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Zap className="w-6 h-6 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="text-xs md:text-sm text-amber-950 dark:text-amber-100 leading-relaxed font-medium">
                {renderText(NIGHT_BEFORE_CRAM_SHEET.cramStrategyBanner, langMode)}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 no-print">
              <button
                type="button"
                onClick={() => {
                  setQuizMaskMode((v) => !v);
                  setRevealedCells({});
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                  quizMaskMode
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-slate-50'
                }`}
              >
                {quizMaskMode ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                <span>
                  {quizMaskMode
                    ? uiLabel('显示全部数字', 'Reveal All Numbers', langMode)
                    : uiLabel('遮挡数字自测', 'Quiz Mask Mode', langMode)}
                </span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90"
              >
                <Printer className="w-4 h-4" />
                <span>{uiLabel('打印速记表 / 存PDF', 'Print / Save PDF', langMode)}</span>
              </button>
            </div>
          </div>

          {/* 4 High-Density Number Cheat Tables */}
          <div className="space-y-5">
            {NIGHT_BEFORE_CRAM_SHEET.tables.map((section) => (
              <section
                key={section.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm"
              >
                <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                  <h2 className="font-bold text-sm md:text-base text-slate-900 dark:text-white">
                    {renderText(section.title, langMode)}
                  </h2>
                  <span className="px-2 py-0.5 rounded bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 text-[10px] font-extrabold tracking-wider">
                    {section.badge}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs md:text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 bg-slate-50/40 dark:bg-slate-900">
                        <th className="py-2.5 px-4 font-semibold w-1/3">
                          {uiLabel('考点项目', 'Exam Parameter', langMode)}
                        </th>
                        <th className="py-2.5 px-4 font-semibold w-1/3">
                          {uiLabel('新加坡法定标准值', 'Official SG BTT Value', langMode)}
                        </th>
                        <th className="py-2.5 px-4 font-semibold w-1/3">
                          {uiLabel('防坑秒杀提示', 'Exam Trap & Contrast', langMode)}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {section.rows.map((row, idx) => {
                        const cellKey = `${section.id}-${idx}`;
                        const isMasked = quizMaskMode && !revealedCells[cellKey];
                        return (
                          <tr
                            key={cellKey}
                            className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                          >
                            <td className="py-3 px-4 font-medium text-slate-900 dark:text-slate-100">
                              {renderText(row.item, langMode)}
                            </td>
                            <td className="py-3 px-4">
                              {isMasked ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setRevealedCells((prev) => ({ ...prev, [cellKey]: true }))
                                  }
                                  className="px-3 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold border border-indigo-200 dark:border-indigo-800"
                                >
                                  {uiLabel('点击揭晓答案', 'Click to Reveal', langMode)}
                                </button>
                              ) : (
                                <span className="font-extrabold text-red-600 dark:text-red-400">
                                  {renderText(row.sgValue, langMode)}
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                              {renderText(row.trapNote, langMode)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            ))}
          </div>

          {/* Police & RHD Driver Hand Signals Cheat Table */}
          <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-bold text-sm md:text-base text-slate-900 dark:text-white">
                {renderText(
                  {
                    zh: '五、交警指挥手势 vs 右舵驾驶员右手手势速查表',
                    en: '5. Traffic Police & RHD Driver Hand Signals Cheat Table',
                  },
                  langMode
                )}
              </h2>
              <div className="flex gap-1.5 no-print">
                {(['all', 'police', 'driver'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setSignalFilter(f)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                      signalFilter === f
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-200/70 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {f === 'all'
                      ? uiLabel('全部', 'All', langMode)
                      : f === 'police'
                        ? uiLabel('交警手势', 'Police', langMode)
                        : uiLabel('右舵司机手势', 'RHD Driver', langMode)}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {NIGHT_BEFORE_CRAM_SHEET.handSignals
                    .filter((s) => signalFilter === 'all' || s.actor === signalFilter)
                    .map((sig, i) => (
                      <tr key={i} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                        <td className="py-3 px-4 w-28">
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                              sig.actor === 'police'
                                ? 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300'
                                : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                            }`}
                          >
                            {sig.actor === 'police'
                              ? uiLabel('交警 Police', 'Police', langMode)
                              : uiLabel('司机 Driver', 'RHD Driver', langMode)}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-medium text-slate-900 dark:text-white">
                          {renderText(sig.gesture, langMode)}
                        </td>
                        <td className="py-3 px-4 font-bold text-red-600 dark:text-red-400">
                          {renderText(sig.meaning, langMode)}
                        </td>
                        <td className="py-3 px-4 text-slate-500 dark:text-slate-400">
                          {renderText(sig.cnContrast, langMode)}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Top 20 Instant-Fail Reflexes */}
          <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 md:p-6 shadow-sm">
            <h2 className="font-bold text-base md:text-lg text-slate-900 dark:text-white mb-4">
              {renderText(
                {
                  zh: '六、进考场前最后 10 分钟：20 条“见题秒选”保命条件反射',
                  en: '6. Top 20 Instant-Fail Traps — "See This -> Pick This" Reflexes',
                },
                langMode
              )}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {NIGHT_BEFORE_CRAM_SHEET.top20Traps.map((trap) => (
                <div
                  key={trap.rank}
                  className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex items-start gap-3"
                >
                  <span className="w-6 h-6 rounded-full bg-red-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                    {trap.rank}
                  </span>
                  <div className="text-xs md:text-sm space-y-1">
                    <div className="font-bold text-slate-900 dark:text-white">
                      {renderText(trap.trigger, langMode)}
                    </div>
                    <div className="text-emerald-700 dark:text-emerald-400 font-semibold">
                      → {renderText(trap.correctReflex, langMode)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 4: 12-CHAPTER OFFICIAL BTD SYLLABUS STUDY GUIDE                 */}
      {/* =================================================================== */}
      {activeTab === 'btd' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col sm:flex-row gap-3 sm:items-center justify-between shadow-sm">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={chapterQuery}
                onChange={(e) => setChapterQuery(e.target.value)}
                placeholder={uiLabel('检索 12 章官方大纲知识点...', 'Search across all 12 BTD syllabus chapters...', langMode)}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs md:text-sm text-slate-900 dark:text-white"
              />
            </div>

            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setExpandedChapters(
                    Object.fromEntries(BTD_CHAPTERS.map((c) => [c.id, true]))
                  )
                }
                className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200"
              >
                {uiLabel('全部展开', 'Expand All', langMode)}
              </button>
              <button
                type="button"
                onClick={() => setExpandedChapters({})}
                className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200"
              >
                {uiLabel('全部收起', 'Collapse All', langMode)}
              </button>
            </div>
          </div>

          {filteredChapters.map((ch) => {
            const isOpen = !!expandedChapters[ch.id];
            return (
              <section
                key={ch.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm"
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpandedChapters((prev) => ({ ...prev, [ch.id]: !prev[ch.id] }))
                  }
                  className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-0.5 rounded-md bg-red-600 text-white text-xs font-extrabold">
                        CH {ch.chapterNumber}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold">
                        {langMode === 'en' ? ch.examWeightBadge.en : ch.examWeightBadge.zh}
                      </span>
                    </div>
                    <h3 className="font-bold text-base md:text-lg text-slate-900 dark:text-white">
                      {renderText(ch.title, langMode)}
                    </h3>
                    <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
                      {renderText(ch.subtitle, langMode)}
                    </p>
                  </div>
                  <div className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-4">
                    <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 p-3.5 text-xs md:text-sm text-amber-950 dark:text-amber-200 font-medium">
                      <strong>🇨🇳→🇸🇬 {uiLabel('换证迁移重点：', 'CN Driver Focus: ', langMode)}</strong>
                      {renderText(ch.cnTransferNote, langMode)}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {ch.mustMemorizeNumbers.map((num, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 p-3"
                        >
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {langMode === 'en' ? num.label.en : num.label.zh}
                          </div>
                          <div className="text-xs md:text-sm font-extrabold text-red-600 dark:text-red-400 mt-0.5">
                            {num.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3">
                      {ch.keyPoints.map((kp, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-slate-200/80 dark:border-slate-800 p-4 space-y-1.5"
                        >
                          <h4 className="font-bold text-sm md:text-base text-slate-900 dark:text-white">
                            {renderText(kp.heading, langMode)}
                          </h4>
                          <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                            {renderText(kp.body, langMode)}
                          </p>
                          {kp.examHighlight && (
                            <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                              ★ {renderText(kp.examHighlight, langMode)}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {onStartCategoryPractice && (
                      <div className="flex justify-end pt-1">
                        <button
                          type="button"
                          onClick={() => onStartCategoryPractice(ch.practiceCategory)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs md:text-sm font-bold shadow-sm"
                        >
                          <span>
                            {uiLabel('立即专项刷本章真题', 'Practice This Topic Now', langMode)}
                          </span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 5: TRILINGUAL GLOSSARY (SG EN <-> SG MANDARIN <-> CN MAINLAND)  */}
      {/* =================================================================== */}
      {activeTab === 'glossary' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-3 shadow-sm">
            <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={glossarySearch}
                  onChange={(e) => setGlossarySearch(e.target.value)}
                  placeholder={uiLabel(
                    '输入英文 (Kerb/Slip road)、新加坡华文 (路隆/交通圈/电单车) 或国内词 (减速带/环岛)...',
                    'Search SG English, SG Mandarin (路隆/交通圈), or Mainland China term...',
                    langMode
                  )}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs md:text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                {uiLabel(
                  `共匹配 ${filteredGlossary.length} / ${TERM_GLOSSARY.length} 个高频术语`,
                  `Showing ${filteredGlossary.length} of ${TERM_GLOSSARY.length} terms`,
                  langMode
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', zh: '全部词条', en: 'All Domains' },
                  { id: 'road-infra', zh: '道路设施', en: 'Road Infra' },
                  { id: 'signs-markings', zh: '标志标线', en: 'Signs & Markings' },
                  { id: 'manoeuvres', zh: '行车操控与路权', en: 'Manoeuvres' },
                  { id: 'licences-laws', zh: '驾照与法规', en: 'Licences & Laws' },
                  { id: 'vehicle-controls', zh: '车辆部件灯光', en: 'Vehicle Controls' },
                  { id: 'hazards-safety', zh: '险情与防御驾驶', en: 'Hazards & Safety' },
                ] as const
              ).map((dom) => (
                <button
                  key={dom.id}
                  type="button"
                  onClick={() => setGlossaryDomain(dom.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                    glossaryDomain === dom.id
                      ? 'bg-red-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  {langMode === 'en' ? dom.en : dom.zh}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                    <th className="py-3 px-4 font-bold">
                      🇬🇧 Official SG English
                    </th>
                    <th className="py-3 px-4 font-bold">
                      🇸🇬 新加坡华文考卷用词
                    </th>
                    <th className="py-3 px-4 font-bold">
                      🇨🇳 中国大陆（科目一）对应词
                    </th>
                    <th className="py-3 px-4 font-bold min-w-[260px]">
                      {uiLabel('真题考点与防坑备注', 'BTT Exam Context & Rule', langMode)}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredGlossary.map((term) => (
                    <tr
                      key={term.id}
                      className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                    >
                      <td className="py-3 px-4 font-extrabold text-slate-900 dark:text-white">
                        {term.sgEnglish}
                      </td>
                      <td className="py-3 px-4 font-bold text-red-600 dark:text-red-400">
                        {term.sgMandarin}
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-700 dark:text-slate-300">
                        {term.cnMainland}
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                        {renderText(term.examNote, langMode)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

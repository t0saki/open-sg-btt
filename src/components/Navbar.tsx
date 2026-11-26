import React from 'react';
import {
  BookOpen,
  Brain,
  ClipboardCheck,
  Compass,
  FlaskConical,
  LayoutDashboard,
  Moon,
  Settings,
  ShieldAlert,
  Sun,
  Zap,
} from 'lucide-react';
import { useAppStore } from '../store/AppContext';
import type { LangMode, NavTab } from '../store/types';

interface NavbarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenSettings: () => void;
}

const NAV_ITEMS: Array<{
  id: NavTab;
  zh: string;
  en: string;
  icon: React.FC<{ className?: string }>;
  highlight?: boolean;
}> = [
  { id: 'dashboard', zh: '总览', en: 'Home', icon: LayoutDashboard },
  { id: 'bootcamp', zh: '3H极速通关', en: '3H Bootcamp', icon: Zap, highlight: true },
  { id: 'practice', zh: '题库刷题', en: 'Practice', icon: BookOpen },
  { id: 'exam', zh: '全真模考', en: 'Mock Exam', icon: ClipboardCheck },
  { id: 'mistakes', zh: '错题记忆', en: 'Mistakes', icon: Brain },
  { id: 'signs', zh: '路标图鉴', en: 'Signs', icon: ShieldAlert },
  { id: 'handbook', zh: '换证宝典', en: 'Handbook', icon: Compass },
  { id: 'labs', zh: '左行实验室', en: 'LHT Labs', icon: FlaskConical },
];

const LANG_OPTIONS: Array<{ mode: LangMode; label: string; title: string }> = [
  { mode: 'zh', label: '中文', title: '简体中文模式 (Official Mandarin)' },
  { mode: 'en', label: 'EN', title: 'Official English BTT Mode (with CN Peek)' },
  { mode: 'bilingual', label: '双语', title: '中英双语对照模式 (Side-by-Side Bilingual)' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  onOpenSettings,
}) => {
  const { state, setLangMode, toggleTheme, dueSm2Ids, activeMistakeIds } = useAppStore();
  const { langMode, theme } = state;

  const badgeCount = Math.max(activeMistakeIds.length, dueSm2Ids.length);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/90 no-print">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onSelectTab('dashboard')}
          className="flex shrink-0 whitespace-nowrap items-center gap-2 sm:gap-2.5 text-left group focus:outline-none"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-rose-700 text-white shadow-sm shadow-red-600/25 group-hover:scale-105 transition-transform">
            <span className="text-xs font-black tracking-tighter">SG</span>
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="font-extrabold tracking-tight text-slate-900 dark:text-white text-sm sm:text-base">
                Open SG BTT
              </span>
              <span className="hidden rounded-md bg-red-500/10 px-1.5 py-0.5 text-[10px] font-bold text-red-600 dark:bg-red-500/20 dark:text-red-300 2xl:inline-block">
                90% PASS
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 hidden 2xl:block whitespace-nowrap">
              {langMode === 'en'
                ? 'SG Basic Theory & CN→SG Licence Suite'
                : '新加坡BTT基本理论 · 中国驾照换证开源平台'}
            </p>
          </div>
        </button>

        {/* Desktop Nav Tabs */}
        <nav
          aria-label="Main navigation"
          className="hidden xl:flex shrink-0 items-center gap-1 rounded-xl bg-slate-100/90 p-1 dark:bg-slate-900"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const showMistakeBadge = item.id === 'mistakes' && badgeCount > 0;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-white text-red-600 shadow-sm dark:bg-slate-800 dark:text-red-400'
                    : item.highlight
                    ? 'bg-gradient-to-r from-amber-500/15 to-orange-500/15 text-orange-700 hover:from-amber-500/25 hover:to-orange-500/25 dark:text-amber-300 font-extrabold'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {langMode === 'en'
                    ? item.en
                    : langMode === 'zh'
                    ? item.zh
                    : `${item.zh}`}
                </span>
                {showMistakeBadge && (
                  <span className="ml-0.5 inline-flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">
                    {badgeCount > 99 ? '99+' : badgeCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Controls: Language Trio + GitHub + Theme + Settings */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <div
            role="group"
            aria-label="Language mode switcher"
            className="flex shrink-0 items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-800 dark:bg-slate-900"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = langMode === opt.mode;
              return (
                <button
                  key={opt.mode}
                  type="button"
                  title={opt.title}
                  onClick={() => setLangMode(opt.mode)}
                  className={`shrink-0 whitespace-nowrap rounded-md px-1.5 py-1 sm:px-2 text-xs font-bold transition-all ${
                    active
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <a
            href="https://github.com/t0saki/open-sg-btt"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Repository"
            title="GitHub Repository · t0saki/open-sg-btt"
            className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="h-4 w-4"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark or light theme"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Open settings and backup"
            title="备份恢复与设置 / Backup & Settings"
            className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Scrollable Nav Strip */}
      <div className="flex xl:hidden items-center gap-1 overflow-x-auto border-t border-slate-200/60 px-3 py-1.5 dark:border-slate-800/60">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const showMistakeBadge = item.id === 'mistakes' && badgeCount > 0;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-red-600 text-white shadow-xs'
                  : item.highlight
                  ? 'bg-amber-500/15 text-orange-700 dark:text-amber-300 font-extrabold'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-400'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{langMode === 'en' ? item.en : item.zh}</span>
              {showMistakeBadge && (
                <span
                  className={`rounded-full px-1.5 text-[10px] font-bold ${
                    isActive ? 'bg-white text-red-600' : 'bg-red-600 text-white'
                  }`}
                >
                  {badgeCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </header>
  );
};

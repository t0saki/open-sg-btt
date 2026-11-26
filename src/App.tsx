import React, { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { SettingsModal } from './components/SettingsModal';
import { HandbookHub } from './handbook';
import { InteractiveLabsHub } from './labs';
import { BootcampPage } from './pages/BootcampPage';
import { DashboardPage } from './pages/DashboardPage';
import { MistakesPage } from './pages/MistakesPage';
import { MockExamPage } from './pages/MockExamPage';
import { PracticePage } from './pages/PracticePage';
import { SignsPage } from './pages/SignsPage';
import { AppProvider, useAppStore } from './store/AppContext';
import { uiText } from './store/i18n';
import type { NavTab, PracticeLaunchConfig } from './store/types';
import type { CategoryId } from './types/schema';

const AppShell: React.FC = () => {
  const { state } = useAppStore();
  const { langMode } = state;

  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [practiceConfig, setPracticeConfig] = useState<PracticeLaunchConfig | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const handleSelectTab = useCallback((tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLaunchPractice = useCallback((config: PracticeLaunchConfig) => {
    setPracticeConfig({ ...config });
    setActiveTab('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleHandbookCategoryPractice = useCallback(
    (category: CategoryId) => {
      handleLaunchPractice({ mode: 'category', category });
    },
    [handleLaunchPractice]
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:py-8">
        {activeTab === 'dashboard' && (
          <DashboardPage
            onNavigate={handleSelectTab}
            onLaunchPractice={handleLaunchPractice}
            onOpenSettings={() => setSettingsOpen(true)}
          />
        )}

        {activeTab === 'bootcamp' && <BootcampPage onNavigate={handleSelectTab} />}

        {activeTab === 'practice' && <PracticePage initialConfig={practiceConfig} />}

        {activeTab === 'exam' && <MockExamPage />}

        {activeTab === 'mistakes' && <MistakesPage />}

        {activeTab === 'signs' && <SignsPage onLaunchPractice={handleLaunchPractice} />}

        {activeTab === 'handbook' && (
          <HandbookHub
            langMode={langMode}
            onStartCategoryPractice={handleHandbookCategoryPractice}
          />
        )}

        {activeTab === 'labs' && <InteractiveLabsHub langMode={langMode} />}
      </main>

      <footer className="border-t border-slate-200/80 bg-white/70 py-6 text-center text-xs text-slate-500 dark:border-slate-800/80 dark:bg-slate-950/70 dark:text-slate-400 no-print">
        <div className="mx-auto max-w-7xl px-4 space-y-1.5">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-bold text-slate-700 dark:text-slate-300">
            <span>
              Open SG BTT · 新加坡基本理论考试与中国驾照换证开源学习平台 (MIT License)
            </span>
            <span className="text-slate-300 dark:text-slate-700">·</span>
            <a
              href="https://github.com/t0saki/open-sg-btt"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-red-600 hover:underline dark:text-red-400"
            >
              <span>GitHub · t0saki/open-sg-btt</span>
            </a>
          </div>
          <p>
            {uiText(
              langMode,
              '依据新加坡警察部队 (SPF)《Basic Theory of Driving》最新考纲与《Road Traffic Act》整理 · 纯本地浏览器存储，零隐私上传。',
              'Aligned with Singapore Police Force (SPF) Basic Theory of Driving (BTD) & Highway Code · 100% client-side privacy.'
            )}
          </p>
        </div>
      </footer>

      <SettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
};

export default App;

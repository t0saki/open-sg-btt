import React, { useState } from 'react';
import { Clock, Compass, Eye, Gauge, Sparkles } from 'lucide-react';
import { BusLaneCheckerLab } from './BusLaneCheckerLab';
import { JunctionSimulatorLab } from './JunctionSimulatorLab';
import { ReadinessCheckLab } from './ReadinessCheckLab';
import { StoppingDistanceLab } from './StoppingDistanceLab';

export type LabLangMode = 'zh' | 'en' | 'bilingual';

export interface InteractiveLabsHubProps {
  langMode: LabLangMode;
}

type LabTabId = 'junctions' | 'bus-lane' | 'stopping' | 'readiness';

export const InteractiveLabsHub: React.FC<InteractiveLabsHubProps> = ({ langMode }) => {
  const [activeLab, setActiveLab] = useState<LabTabId>('junctions');

  const ui = (zh: string, en: string) =>
    langMode === 'en' ? en : langMode === 'zh' ? zh : `${zh} · ${en}`;

  const labTabs: {
    id: LabTabId;
    icon: React.ReactNode;
    zh: string;
    en: string;
    badge: string;
  }[] = [
    {
      id: 'junctions',
      icon: <Compass className="w-4 h-4" />,
      zh: '左行路口与顺时针交通圈推演',
      en: 'LHT Junction & Roundabout Sim',
      badge: '8 Scenarios',
    },
    {
      id: 'bus-lane',
      icon: <Clock className="w-4 h-4" />,
      zh: '巴士专用道实时时钟判罚器',
      en: 'Bus Lane Clock Checker',
      badge: 'Sat Trap!',
    },
    {
      id: 'stopping',
      icon: <Gauge className="w-4 h-4" />,
      zh: '湿滑刹车与 2秒/4秒跟车实验室',
      en: 'Stopping & 2s/4s Gap Lab',
      badge: 'Physics',
    },
    {
      id: 'readiness',
      icon: <Eye className="w-4 h-4" />,
      zh: '色觉筛查 & 首年13分吊销计算器',
      en: 'Colour Check & DIPS Calc',
      badge: 'Pre-Test',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header & Lab Switcher */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white rounded-2xl p-6 shadow-lg">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>
            {ui(
              '新加坡左行右舵（LHT + RHD）交互式视觉实验室',
              'Interactive Left-Hand Traffic & BTT Physics Labs'
            )}
          </span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
          {ui(
            '把“靠左走、顺时针、看右边、周六黄红线”练成肌肉本能',
            'Interactive Singapore Left-Hand Driving & Exam Labs'
          )}
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5 mt-5">
          {labTabs.map((tab) => {
            const active = activeLab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveLab(tab.id)}
                className={`flex items-center justify-between gap-2 px-4 py-3 rounded-xl text-left text-xs sm:text-sm font-bold transition-all ${
                  active
                    ? 'bg-white text-slate-900 shadow-md scale-[1.01]'
                    : 'bg-white/10 text-white/90 hover:bg-white/20'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span className="shrink-0">{tab.icon}</span>
                  <span className="truncate">{langMode === 'en' ? tab.en : tab.zh}</span>
                </span>
                <span
                  className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold shrink-0 ${
                    active ? 'bg-blue-100 text-blue-800' : 'bg-black/30 text-blue-200'
                  }`}
                >
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Lab Body */}
      {activeLab === 'junctions' && <JunctionSimulatorLab langMode={langMode} />}
      {activeLab === 'bus-lane' && <BusLaneCheckerLab langMode={langMode} />}
      {activeLab === 'stopping' && <StoppingDistanceLab langMode={langMode} />}
      {activeLab === 'readiness' && <ReadinessCheckLab langMode={langMode} />}
    </div>
  );
};

import React from 'react';
import { VISUAL_MAP } from './catalog';
import { renderMandatoryOrProhibitorySign } from './svg/MandatoryProhibitorySigns';
import { renderWarningOrInfoSign } from './svg/WarningInfoSigns';
import { renderRoadMarkingSvg } from './svg/RoadMarkingsSvg';
import { renderTrafficScenarioSvg } from './svg/TrafficScenariosSvg';
import { renderHandSignalSvg } from './svg/HandSignalsSvg';

export interface VisualRendererProps {
  visualId: string;
  className?: string;
  showCaption?: boolean;
}

export const VisualRenderer: React.FC<VisualRendererProps> = ({
  visualId,
  className = '',
  showCaption = false,
}) => {
  const meta = VISUAL_MAP[visualId];

  const signContent =
    renderMandatoryOrProhibitorySign(visualId) ?? renderWarningOrInfoSign(visualId);
  const wideContent =
    signContent === null
      ? (renderRoadMarkingSvg(visualId) ??
        renderTrafficScenarioSvg(visualId) ??
        renderHandSignalSvg(visualId))
      : null;

  // Clean fallback card if an unknown visualId is ever passed
  if (!signContent && !wideContent) {
    return (
      <div
        className={`inline-flex flex-col items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-4 text-center ${className}`}
      >
        <svg viewBox="0 0 200 200" className="w-32 h-32">
          <rect
            x="20"
            y="20"
            width="160"
            height="160"
            rx="18"
            fill="#F1F5F9"
            stroke="#94A3B8"
            strokeWidth="4"
            strokeDasharray="10 8"
          />
          <circle cx="100" cy="86" r="24" fill="none" stroke="#64748B" strokeWidth="5" />
          <text
            x="100"
            y="95"
            textAnchor="middle"
            fill="#475569"
            fontSize="28"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            ?
          </text>
          <text
            x="100"
            y="142"
            textAnchor="middle"
            fill="#64748B"
            fontSize="12"
            fontWeight="700"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            {visualId || 'unknown-visual'}
          </text>
        </svg>
      </div>
    );
  }

  const isWide = wideContent !== null;
  const ariaLabel = showCaption && meta ? `${meta.title.en} (${meta.title.zh})` : 'Singapore BTT Traffic Illustration';

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {isWide ? (
        <svg
          viewBox="0 0 320 220"
          role="img"
          aria-label={ariaLabel}
          className="w-full max-w-[340px] h-auto rounded-xl shadow-sm border border-slate-200/80 dark:border-slate-700/80 overflow-hidden"
        >
          {wideContent}
        </svg>
      ) : (
        <svg
          viewBox="0 0 200 200"
          role="img"
          aria-label={ariaLabel}
          className="w-full max-w-[200px] h-auto drop-shadow-sm"
        >
          {signContent}
        </svg>
      )}

      {showCaption && meta && (
        <div className="mt-2 text-center space-y-0.5 px-2">
          <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-tight">
            {meta.title.zh}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 leading-tight">
            {meta.title.en}
          </div>
        </div>
      )}
    </div>
  );
};

export default VisualRenderer;

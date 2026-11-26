import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  RotateCcw,
  Upload,
  X,
} from 'lucide-react';
import { useAppStore } from '../store/AppContext';
import { uiText } from '../store/i18n';
import { toDateKey } from '../store/sm2';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const {
    state,
    setExamDate,
    setStudyPlanMode,
    exportStateJson,
    importStateJson,
    resetProgress,
  } = useAppStore();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  const { langMode } = state;

  const handleExport = () => {
    const json = exportStateJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `open-sg-btt-backup-${toDateKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedback({
      type: 'success',
      message: uiText(
        langMode,
        '学习进度 JSON 已导出下载！',
        'Study progress JSON exported successfully!'
      ),
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = importStateJson(text);
    if (res.ok) {
      setFeedback({
        type: 'success',
        message: uiText(
          langMode,
          '学习进度与错题记录已成功恢复！',
          'Progress and mistake records restored!'
        ),
      });
    } else {
      setFeedback({
        type: 'error',
        message: `${uiText(langMode, '导入失败：', 'Import failed: ')}${res.error}`,
      });
    }
    e.target.value = '';
  };

  const handleConfirmReset = () => {
    resetProgress();
    setConfirmReset(false);
    setFeedback({
      type: 'success',
      message: uiText(
        langMode,
        '所有刷题记录、错题本与模考历史已重置。',
        'All practice, mistake, and mock exam records have been reset.'
      ),
    });
  };

  const answeredCount = Object.keys(state.records).length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            {uiText(langMode, '备考设置与数据备份', 'Study Settings & Data Portability')}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-5">
          {/* Exam Date & Study Plan */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
            <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              <Calendar className="h-4 w-4 text-red-600" />
              <span>{uiText(langMode, 'BTT 考试日期倒计时', 'Target BTT Exam Date')}</span>
            </label>
            <div className="mt-2 flex items-center gap-2">
              <input
                type="date"
                value={state.examDate ?? ''}
                onChange={(e) => setExamDate(e.target.value || null)}
                className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
              {state.examDate && (
                <button
                  type="button"
                  onClick={() => setExamDate(null)}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
                >
                  {langMode === 'en' ? 'Clear' : '清除'}
                </button>
              )}
            </div>

            <div className="mt-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {uiText(langMode, '备考节奏模式', 'Study Plan Mode')}
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setStudyPlanMode('2h-cram')}
                  className={`rounded-lg border px-3 py-2 text-left text-xs font-bold transition-all ${
                    state.studyPlanMode === '2h-cram'
                      ? 'border-red-600 bg-red-600/10 text-red-700 dark:text-red-300'
                      : 'border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                  }`}
                >
                  ⚡ {langMode === 'en' ? '2-Hour Pre-Exam Cram' : '换证备考 · 2小时考前速记'}
                </button>
                <button
                  type="button"
                  onClick={() => setStudyPlanMode('3d-mastery')}
                  className={`rounded-lg border px-3 py-2 text-left text-xs font-bold transition-all ${
                    state.studyPlanMode === '3d-mastery'
                      ? 'border-red-600 bg-red-600/10 text-red-700 dark:text-red-300'
                      : 'border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                  }`}
                >
                  📅 {langMode === 'en' ? '3-Day 48+/50 Mastery' : '3天稳过48分全掌握计划'}
                </button>
              </div>
            </div>
          </div>

          {/* Export / Import JSON */}
          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {uiText(
                langMode,
                '本地隐私存储 · 跨设备导入/导出',
                '100% Local Privacy · JSON Backup & Restore'
              )}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {uiText(
                langMode,
                `当前已记录 ${answeredCount} 道刷题轨迹、${state.examHistory.length} 次全真模考与 ${state.bookmarks.length} 道收藏。无需注册账号，可随时导出 JSON 备份到手机或电脑。`,
                `Currently storing ${answeredCount} practiced questions, ${state.examHistory.length} mock exams, and ${state.bookmarks.length} bookmarks locally.`
              )}
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
              >
                <Download className="h-4 w-4" />
                <span>{uiText(langMode, '导出备份 JSON', 'Export Backup JSON')}</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <Upload className="h-4 w-4" />
                <span>{uiText(langMode, '导入恢复 JSON', 'Import Backup JSON')}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          </div>

          {/* Reset Danger Zone */}
          <div className="rounded-xl border border-rose-200/80 bg-rose-50/40 p-4 dark:border-rose-900/50 dark:bg-rose-950/20">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-rose-900 dark:text-rose-300">
                  {uiText(langMode, '重置所有学习记录', 'Reset Study Progress')}
                </h3>
                <p className="text-xs text-rose-700/80 dark:text-rose-400/80">
                  {uiText(
                    langMode,
                    '清空所有错题、SM-2记忆进度与模考成绩（不可撤销）。',
                    'Clears all answered history, mistakes, SM-2 queue, and mock exam scores.'
                  )}
                </p>
              </div>
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-rose-300 bg-white px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-800 dark:bg-slate-900 dark:text-rose-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{langMode === 'en' ? 'Reset' : '清空记录'}</span>
                </button>
              ) : (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleConfirmReset}
                    className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700"
                  >
                    {langMode === 'en' ? 'Confirm Wipe' : '确认清空'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {langMode === 'en' ? 'Cancel' : '取消'}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Open-Source Repository About Section */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs dark:border-slate-800 dark:bg-slate-950/50">
            <div>
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {uiText(langMode, '开源项目仓库 (MIT License)', 'Open-Source Repository (MIT)')}
              </span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {uiText(
                  langMode,
                  '欢迎 Star、反馈勘误或提交 PR 共建题库',
                  'Star, report issues, or contribute questions on GitHub'
                )}
              </p>
            </div>
            <a
              href="https://github.com/t0saki/open-sg-btt"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-bold text-slate-800 hover:border-red-400 hover:text-red-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-red-400 transition-colors"
            >
              <span>GitHub · t0saki/open-sg-btt</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {feedback && (
            <div
              className={`flex items-center gap-2 rounded-xl p-3 text-xs font-semibold ${
                feedback.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : 'bg-rose-50 text-rose-800 dark:bg-rose-950/50 dark:text-rose-300'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{feedback.message}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

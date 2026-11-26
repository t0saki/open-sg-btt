import React from 'react';
import {
  AlertTriangle,
  Award,
  Bookmark,
  BookOpenCheck,
  CheckCircle2,
  Eye,
  EyeOff,
  Flame,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import { isExamRecallQuestion } from '../store/examGenerator';
import { uiText } from '../store/i18n';
import type { LangMode, QuestionRecord } from '../store/types';
import type { BttQuestion } from '../types/schema';
import { VisualRenderer } from '../visuals/VisualRenderer';

interface QuestionCardProps {
  question: BttQuestion;
  langMode: LangMode;
  selectedOption: number | null;
  isSubmitted: boolean;
  onSelectOption?: (optionIdx: number) => void;
  isBookmarked: boolean;
  onToggleBookmark?: () => void;
  record?: QuestionRecord;
  peekChinese?: boolean;
  onTogglePeekChinese?: () => void;
  indexBadge?: string;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  langMode,
  selectedOption,
  isSubmitted,
  onSelectOption,
  isBookmarked,
  onToggleBookmark,
  record,
  peekChinese = false,
  onTogglePeekChinese,
  indexBadge,
}) => {
  const catMeta = CATEGORY_MAP[question.category];
  const showEnglish = langMode === 'en' || langMode === 'bilingual';
  const showChinese = langMode === 'zh' || langMode === 'bilingual' || peekChinese;
  const isRecall = isExamRecallQuestion(question);

  const isCorrectSelection =
    isSubmitted && selectedOption !== null && selectedOption === question.correctIndex;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      {/* Top Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5 dark:border-slate-800/80">
        <div className="flex flex-wrap items-center gap-2">
          {indexBadge && (
            <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white dark:bg-slate-100 dark:text-slate-900">
              {indexBadge}
            </span>
          )}
          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {question.id}
          </span>
          {catMeta && (
            <span
              className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${catMeta.accentBg} ${catMeta.accentText} ${catMeta.accentBorder}`}
            >
              {langMode === 'en' ? catMeta.shortTitle.en : catMeta.shortTitle.zh}
            </span>
          )}
          <span
            title="Difficulty level"
            className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-amber-600 dark:bg-slate-800 dark:text-amber-400"
          >
            {'★'.repeat(question.difficulty)}
            {'☆'.repeat(3 - question.difficulty)}
          </span>
          {isRecall && (
            <span className="inline-flex items-center gap-1 rounded-md bg-indigo-500/15 px-2 py-0.5 text-xs font-bold text-indigo-700 dark:text-indigo-300">
              <Award className="h-3 w-3" />
              {langMode === 'en' ? 'Exam Recall' : '高频真题'}
            </span>
          )}
          {question.cnDriverTrap && (
            <span className="inline-flex items-center gap-1 rounded-md bg-orange-500/15 px-2 py-0.5 text-xs font-bold text-orange-700 dark:text-orange-300">
              <AlertTriangle className="h-3 w-3" />
              {langMode === 'en' ? 'CN→SG Trap' : '老司机易错'}
            </span>
          )}
          {record && record.wrongCount > 0 && (
            <span
              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-bold ${
                record.mastered
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
              }`}
            >
              <Flame className="h-3 w-3" />
              {record.mastered
                ? uiText(langMode, '已三连对斩题', 'Mastered 3/3')
                : uiText(
                    langMode,
                    `错${record.wrongCount}次 · 连对 ${record.consecutiveCorrect}/3`,
                    `Missed ${record.wrongCount}x · Streak ${record.consecutiveCorrect}/3`
                  )}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {langMode === 'en' && onTogglePeekChinese && (
            <button
              type="button"
              onClick={onTogglePeekChinese}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-all ${
                peekChinese
                  ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
              title="Shortcut: L"
            >
              {peekChinese ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              <span>{peekChinese ? '隐藏中文 (L)' : '偷看中文 (L)'}</span>
            </button>
          )}

          {onToggleBookmark && (
            <button
              type="button"
              onClick={onToggleBookmark}
              title="Bookmark question (Shortcut: B)"
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-all ${
                isBookmarked
                  ? 'border-amber-400 bg-amber-400/15 text-amber-700 dark:text-amber-300'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
              <span className="hidden sm:inline">
                {isBookmarked
                  ? langMode === 'en'
                    ? 'Saved'
                    : '已收藏'
                  : langMode === 'en'
                  ? 'Save'
                  : '收藏'}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Visual SVG Diagram (if present) */}
      {question.visualId && (
        <div className="mt-4 flex flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="w-full max-w-[260px]">
            <VisualRenderer
              visualId={question.visualId}
              showCaption={isSubmitted}
              className="mx-auto max-h-52 w-full"
            />
          </div>
        </div>
      )}

      {/* Question Stem */}
      <div className="mt-4 space-y-2">
        {showEnglish && (
          <h3 className="text-base font-bold leading-relaxed text-slate-900 dark:text-slate-50 sm:text-lg">
            {question.stem.en}
          </h3>
        )}
        {showChinese && (
          <p
            className={`${
              showEnglish
                ? 'text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base'
                : 'text-base font-bold leading-relaxed text-slate-900 dark:text-slate-50 sm:text-lg'
            }`}
          >
            {question.stem.zh}
          </p>
        )}
      </div>

      {/* Options */}
      <div className="mt-5 space-y-2.5">
        {question.options.map((opt, idx) => {
          const isSelected = selectedOption === idx;
          const isRightAnswer = idx === question.correctIndex;

          let cardClass =
            'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700 dark:hover:bg-slate-800/70';
          let badgeClass =
            'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';

          if (isSubmitted) {
            if (isRightAnswer) {
              cardClass =
                'border-emerald-500 bg-emerald-50/90 dark:border-emerald-500/80 dark:bg-emerald-950/40 ring-1 ring-emerald-500/30';
              badgeClass = 'bg-emerald-600 text-white';
            } else if (isSelected && !isRightAnswer) {
              cardClass =
                'border-rose-500 bg-rose-50/90 dark:border-rose-500/80 dark:bg-rose-950/40 ring-1 ring-rose-500/30';
              badgeClass = 'bg-rose-600 text-white';
            } else {
              cardClass =
                'border-slate-200/70 bg-slate-50/40 opacity-75 dark:border-slate-800/60 dark:bg-slate-900/30';
            }
          } else if (isSelected) {
            cardClass =
              'border-red-600 bg-red-50/70 ring-1 ring-red-600/30 dark:border-red-50 dark:bg-red-950/30';
            badgeClass = 'bg-red-600 text-white';
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={!onSelectOption || isSubmitted}
              onClick={() => onSelectOption?.(idx)}
              className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-all ${cardClass}`}
            >
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold transition-colors ${badgeClass}`}
              >
                {OPTION_LETTERS[idx] ?? idx + 1}
              </span>

              <div className="min-w-0 flex-1 space-y-1">
                {showEnglish && (
                  <div className="text-sm font-semibold leading-snug text-slate-900 dark:text-slate-100 sm:text-base">
                    {opt.en}
                  </div>
                )}
                {showChinese && (
                  <div
                    className={`${
                      showEnglish
                        ? 'text-xs font-normal leading-snug text-slate-600 dark:text-slate-300 sm:text-sm'
                        : 'text-sm font-semibold leading-snug text-slate-900 dark:text-slate-100 sm:text-base'
                    }`}
                  >
                    {opt.zh}
                  </div>
                )}
              </div>

              {isSubmitted && isRightAnswer && (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              )}
              {isSubmitted && isSelected && !isRightAnswer && (
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
              )}
              {!isSubmitted && onSelectOption && (
                <span className="hidden rounded border border-slate-200 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 dark:border-slate-700 sm:inline-block">
                  {idx + 1}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation & CN Driver Trap Callout */}
      {isSubmitted && (
        <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div
            className={`rounded-xl border p-4 ${
              isCorrectSelection
                ? 'border-emerald-200 bg-emerald-50/60 dark:border-emerald-900/60 dark:bg-emerald-950/25'
                : 'border-slate-200 bg-slate-50/90 dark:border-slate-800 dark:bg-slate-800/40'
            }`}
          >
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                <BookOpenCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>
                  {uiText(
                    langMode,
                    `官方考纲解析（正确答案：${OPTION_LETTERS[question.correctIndex]}）`,
                    `Official BTD Explanation (Correct: ${OPTION_LETTERS[question.correctIndex]})`
                  )}
                </span>
              </div>
              {question.btdReference && (
                <span className="rounded-md bg-white/80 px-2 py-0.5 text-[11px] font-semibold text-slate-600 shadow-2xs dark:bg-slate-900 dark:text-slate-300">
                  {question.btdReference}
                </span>
              )}
            </div>

            <div className="space-y-1.5 text-sm leading-relaxed">
              {showEnglish && (
                <p className="text-slate-800 dark:text-slate-100">{question.explanation.en}</p>
              )}
              {showChinese && (
                <p
                  className={
                    showEnglish
                      ? 'text-slate-600 dark:text-slate-300'
                      : 'text-slate-800 dark:text-slate-100'
                  }
                >
                  {question.explanation.zh}
                </p>
              )}
            </div>
          </div>

          {question.cnDriverTrap && (
            <div className="rounded-xl border border-amber-300/80 bg-gradient-to-r from-amber-50 to-orange-50/70 p-4 dark:border-amber-700/50 dark:from-amber-950/40 dark:to-orange-950/30">
              <div className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold text-amber-900 dark:text-amber-300">
                <Sparkles className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <span>
                  {uiText(
                    langMode,
                    '中国老司机肌肉记忆防坑警报',
                    'CN→SG Driver Muscle-Memory Trap'
                  )}
                </span>
              </div>
              <div className="space-y-1 text-sm leading-relaxed">
                {showEnglish && (
                  <p className="font-medium text-amber-950 dark:text-amber-100">
                    {question.cnDriverTrap.en}
                  </p>
                )}
                {showChinese && (
                  <p
                    className={
                      showEnglish
                        ? 'text-amber-900/90 dark:text-amber-200/90'
                        : 'font-medium text-amber-950 dark:text-amber-100'
                    }
                  >
                    {question.cnDriverTrap.zh}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

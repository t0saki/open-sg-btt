import type { LocalizedText } from '../types/schema';
import type { LangMode } from './types';

/**
 * Formats short UI labels according to the active language mode.
 */
export function uiText(langMode: LangMode, zh: string, en: string): string {
  if (langMode === 'zh') return zh;
  if (langMode === 'en') return en;
  return `${zh} · ${en}`;
}

/**
 * Picks single primary string when single-line text is needed.
 */
export function primaryText(text: LocalizedText, langMode: LangMode): string {
  if (langMode === 'en') return text.en;
  return text.zh;
}

/**
 * Formats seconds as MM:SS.
 */
export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = String(Math.floor(safe / 60)).padStart(2, '0');
  const s = String(safe % 60).padStart(2, '0');
  return `${m}:${s}`;
}

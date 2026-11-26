import { describe, expect, it } from 'vitest';
import {
  ALL_QUESTIONS,
  CATEGORIES,
  CATEGORY_MAP,
  VISUAL_CATALOG,
  VISUAL_MAP,
} from '../src/data';
import { curateGolden120Questions, HIGH_RISK_35_VISUAL_IDS } from '../src/store/golden120';

describe('Open SG BTT Integrated Question Bank & Visual Catalog Integrity', () => {
  it('contains >= 550 authentic bilingual BTT questions across all 10 categories', () => {
    expect(ALL_QUESTIONS.length).toBeGreaterThanOrEqual(550);

    for (const cat of CATEGORIES) {
      const catCount = ALL_QUESTIONS.filter((q) => q.category === cat.id).length;
      expect(catCount, `Category ${cat.id} should have >= 40 questions`).toBeGreaterThanOrEqual(40);
    }
  });

  it('has globally unique question IDs and valid schema fields on every question', () => {
    const seenIds = new Set<string>();

    for (const q of ALL_QUESTIONS) {
      expect(q.id.trim().length).toBeGreaterThan(2);
      expect(seenIds.has(q.id), `Duplicate question ID found: ${q.id}`).toBe(false);
      seenIds.add(q.id);

      expect(CATEGORY_MAP[q.category], `Invalid category on ${q.id}: ${q.category}`).toBeDefined();
      expect(q.stem.en.trim().length, `Empty EN stem on ${q.id}`).toBeGreaterThan(5);
      expect(q.stem.zh.trim().length, `Empty ZH stem on ${q.id}`).toBeGreaterThan(3);

      expect(q.options.length, `${q.id} should have 3 or 4 options`).toBeGreaterThanOrEqual(3);
      expect(q.options.length).toBeLessThanOrEqual(4);

      for (const opt of q.options) {
        expect(opt.en.trim().length, `Empty EN option on ${q.id}`).toBeGreaterThan(0);
        expect(opt.zh.trim().length, `Empty ZH option on ${q.id}`).toBeGreaterThan(0);
      }

      expect(
        Number.isInteger(q.correctIndex) &&
          q.correctIndex >= 0 &&
          q.correctIndex < q.options.length,
        `Invalid correctIndex ${q.correctIndex} on ${q.id}`
      ).toBe(true);

      expect(q.explanation.en.trim().length, `Empty EN explanation on ${q.id}`).toBeGreaterThan(5);
      expect(q.explanation.zh.trim().length, `Empty ZH explanation on ${q.id}`).toBeGreaterThan(3);

      expect([1, 2, 3]).toContain(q.difficulty);
      expect(Array.isArray(q.tags)).toBe(true);
    }
  });

  it('has well-balanced correctIndex distribution across options', () => {
    const counts = [0, 0, 0, 0];
    for (const q of ALL_QUESTIONS) {
      counts[q.correctIndex] = (counts[q.correctIndex] ?? 0) + 1;
    }
    const total = ALL_QUESTIONS.length;
    // None of indices 0, 1, 2 should dominate (> 50%) or starve (< 20%)
    for (const idx of [0, 1, 2]) {
      const ratio = counts[idx] / total;
      expect(ratio, `Option index ${idx} ratio=${ratio.toFixed(2)} out of balance`).toBeGreaterThan(0.2);
      expect(ratio, `Option index ${idx} ratio=${ratio.toFixed(2)} out of balance`).toBeLessThan(0.5);
    }
  });

  it('validates all visualId references in questions and High-Risk 35 list against VISUAL_MAP', () => {
    expect(VISUAL_CATALOG.length).toBeGreaterThanOrEqual(100);

    const seenVisualIds = new Set<string>();
    for (const v of VISUAL_CATALOG) {
      expect(seenVisualIds.has(v.id), `Duplicate visual ID: ${v.id}`).toBe(false);
      seenVisualIds.add(v.id);
      expect(v.title.en.trim().length).toBeGreaterThan(0);
      expect(v.title.zh.trim().length).toBeGreaterThan(0);
    }

    for (const q of ALL_QUESTIONS) {
      if (q.visualId) {
        expect(
          VISUAL_MAP[q.visualId],
          `Question ${q.id} references unknown visualId "${q.visualId}"`
        ).toBeDefined();
      }
    }

    for (const id of HIGH_RISK_35_VISUAL_IDS) {
      expect(VISUAL_MAP[id], `HIGH_RISK_35_VISUAL_IDS unknown visualId "${id}"`).toBeDefined();
    }
  });

  it('curates 120 Golden Archetypes covering all 10 categories cleanly', () => {
    const golden = curateGolden120Questions(ALL_QUESTIONS, 120);
    expect(golden).toHaveLength(120);
    for (const cat of CATEGORIES) {
      expect(golden.some((q) => q.category === cat.id)).toBe(true);
    }
  });
});

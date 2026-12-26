import { describe, expect, it } from 'vitest';
import { ALL_SYMBOLS, SYMBOL_BY_SLUG } from '../src/data/symbols';
import { CATEGORY_MAP } from '../src/data/categories';

describe('TuSignificado official symbols dataset', () => {
  it('contains at least 120 unique official symbols across all 6 categories', () => {
    expect(ALL_SYMBOLS.length).toBeGreaterThanOrEqual(120);
    const slugs = new Set(ALL_SYMBOLS.map((s) => s.slug));
    expect(slugs.size).toBe(ALL_SYMBOLS.length);

    const cats = new Set(ALL_SYMBOLS.map((s) => s.category));
    expect(cats.size).toBe(6);
  });

  it('has valid categories, related slugs, and complete required copy', () => {
    for (const s of ALL_SYMBOLS) {
      expect(CATEGORY_MAP[s.category]).toBeDefined();
      expect(s.name.length).toBeGreaterThan(3);
      expect(s.summary.length).toBeGreaterThan(15);
      expect(s.meaning.length).toBeGreaterThan(30);
      expect(s.immediateAction.length).toBeGreaterThan(15);
      expect(s.commonCauses.length).toBeGreaterThanOrEqual(1);
      for (const c of s.commonCauses) {
        expect(c.trim().length).toBeGreaterThan(8);
      }
      for (const rel of s.relatedSlugs) {
        expect(SYMBOL_BY_SLUG[rel]).toBeDefined();
      }
    }
  });

  it('contains zero em-dashes across all symbol copy', () => {
    for (const s of ALL_SYMBOLS) {
      const joined = [
        s.name,
        s.shortName,
        s.summary,
        s.meaning,
        s.immediateAction,
        s.doNot,
        ...s.commonCauses,
        ...s.aliases,
      ].join(' ');
      expect(joined).not.toContain('\u2014');
    }
  });
});

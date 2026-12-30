import { describe, expect, it } from 'vitest';
import { ALL_SYMBOLS, SYMBOL_BY_SLUG } from '../src/data/symbols';
import { CATEGORY_MAP } from '../src/data/categories';
import { buildSymbolDescription, buildSymbolTitle } from '../src/utils/symbolSeo';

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

  it('generates unique high-CTR titles <= 65 chars and descriptions in 115..158 chars for all 122 symbols', () => {
    const seenTitles = new Set<string>();
    for (const s of ALL_SYMBOLS) {
      const title = buildSymbolTitle(s);
      const desc = buildSymbolDescription(s);

      expect(seenTitles.has(title), `Duplicate title: ${title}`).toBe(false);
      seenTitles.add(title);

      expect(title.length, `Title too short/long (${title.length}): ${title}`).toBeGreaterThanOrEqual(25);
      expect(title.length, `Title > 65 (${title.length}): ${title}`).toBeLessThanOrEqual(65);
      expect(title).not.toMatch(/\b(Luz|Símbolo|Plástico)\s+\1\b/i);
      expect(title).not.toContain('\u2014');

      expect(desc.length, `Desc too short (${desc.length}) for ${s.slug}: ${desc}`).toBeGreaterThanOrEqual(115);
      expect(desc.length, `Desc too long (${desc.length}) for ${s.slug}: ${desc}`).toBeLessThanOrEqual(158);
      expect(desc.toLowerCase(), `Desc missing qué hacer for ${s.slug}: ${desc}`).toContain('qué hacer');
      expect(desc, `Desc missing standard for ${s.slug}: ${desc}`).toContain(s.standard);
      expect(desc, `Desc has dangling preposition for ${s.slug}: ${desc}`).not.toMatch(
        /(?:^|\s)(a|al|con|de|del|el|en|la|los|las|o|para|por|que|sin|un|una|y)\./i
      );
      expect(desc.split('(').length, `Unbalanced parens for ${s.slug}: ${desc}`).toBe(desc.split(')').length);
      expect(desc).not.toContain('\u2014');
    }
  });
});

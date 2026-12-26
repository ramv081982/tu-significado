import { SYMBOLS_AUTO } from './symbolsAuto';
import { SYMBOLS_LAUNDRY } from './symbolsLaundry';
import { SYMBOLS_APPLIANCES } from './symbolsAppliances';
import { SYMBOLS_PLASTICS } from './symbolsPlastics';
import { SYMBOLS_PACKAGING } from './symbolsPackaging';
import { SYMBOLS_SAFETY } from './symbolsSafety';
import type { OfficialSymbol, SymbolCategoryId } from './types';

export const ALL_SYMBOLS: OfficialSymbol[] = [
  ...SYMBOLS_AUTO,
  ...SYMBOLS_LAUNDRY,
  ...SYMBOLS_APPLIANCES,
  ...SYMBOLS_PLASTICS,
  ...SYMBOLS_PACKAGING,
  ...SYMBOLS_SAFETY,
];

export const SYMBOL_BY_SLUG: Record<string, OfficialSymbol> = Object.fromEntries(
  ALL_SYMBOLS.map((s) => [s.slug, s])
);

export function getSymbolsByCategory(cat: SymbolCategoryId): OfficialSymbol[] {
  return ALL_SYMBOLS.filter((s) => s.category === cat);
}

export function getCriticalAutoSymbols(): OfficialSymbol[] {
  return SYMBOLS_AUTO.filter((s) => s.urgency === 'critico');
}

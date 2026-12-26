import { useEffect, useMemo, useState } from 'react';
import { ALL_SYMBOLS } from '../data/symbols';
import {
  CATEGORY_MAP,
  COLOR_LABELS,
  SHAPE_LABELS,
  SYMBOL_CATEGORIES,
  URGENCY_LABELS,
} from '../data/categories';
import type { OfficialSymbol, SymbolCategoryId, SymbolColor, SymbolShape, SymbolUrgency } from '../data/types';
import SymbolGlyph from './SymbolGlyph';

const COLOR_HEX: Record<SymbolColor, string> = {
  rojo: '#EF4444',
  ambar: '#F59E0B',
  verde: '#22C55E',
  azul: '#3B82F6',
  negro: '#141413',
};

const COLOR_SHORT: Record<SymbolColor, string> = {
  rojo: 'Rojo',
  ambar: 'Ámbar',
  verde: 'Verde',
  azul: 'Azul',
  negro: 'Negro',
};

function interleaveByCategory(items: OfficialSymbol[]): OfficialSymbol[] {
  const buckets = SYMBOL_CATEGORIES.map((c) => items.filter((s) => s.category === c.id));
  const out: OfficialSymbol[] = [];
  let maxLen = 0;
  for (const b of buckets) if (b.length > maxLen) maxLen = b.length;
  for (let i = 0; i < maxLen; i++) {
    for (const b of buckets) {
      if (b[i]) out.push(b[i]);
    }
  }
  return out;
}

function normalize(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export default function VisualDecoder() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<SymbolCategoryId | 'all'>('all');
  const [color, setColor] = useState<SymbolColor | 'all'>('all');
  const [shape, setShape] = useState<SymbolShape | 'all'>('all');
  const [urgency, setUrgency] = useState<SymbolUrgency | 'all'>('all');
  const [selected, setSelected] = useState<OfficialSymbol | null>(null);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get('cat') as SymbolCategoryId | null;
      const qParam = params.get('q');
      const colParam = params.get('color') as SymbolColor | null;
      if (catParam && CATEGORY_MAP[catParam]) setCategory(catParam);
      if (qParam) setQuery(qParam);
      if (colParam && COLOR_HEX[colParam]) setColor(colParam);
    } catch {
      // ignore URL errors
    }
  }, []);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    const matched = ALL_SYMBOLS.filter((s) => {
      if (category !== 'all' && s.category !== category) return false;
      if (color !== 'all' && s.color !== color) return false;
      if (shape !== 'all' && s.shape !== shape) return false;
      if (urgency !== 'all' && s.urgency !== urgency) return false;
      if (!q) return true;
      const haystack = normalize(
        `${s.name} ${s.shortName} ${s.standard} ${s.summary} ${s.aliases.join(' ')}`
      );
      return haystack.includes(q);
    });
    return category === 'all' && !q ? interleaveByCategory(matched) : matched;
  }, [query, category, color, shape, urgency]);

  const resetAll = () => {
    setQuery('');
    setCategory('all');
    setColor('all');
    setShape('all');
    setUrgency('all');
    setSelected(null);
  };

  const hasFilters = query !== '' || category !== 'all' || color !== 'all' || shape !== 'all' || urgency !== 'all';

  return (
    <div className="ts-decoder-shell">
      {/* Left Swiss Control Panel */}
      <aside className="ts-sidebar" aria-label="Filtros del decodificador visual">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1rem' }}>Filtros visuales</strong>
          {hasFilters && (
            <button
              type="button"
              onClick={resetAll}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--accent)',
                fontWeight: 700,
                fontSize: '0.78rem',
                cursor: 'pointer',
              }}
            >
              Limpiar todo
            </button>
          )}
        </div>

        <div className="ts-filter-group">
          <label htmlFor="ts-search-input">Buscar por nombre, apodo o ISO</label>
          <input
            id="ts-search-input"
            type="search"
            className="ts-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ej: aceitera, 30°, PP 5..."
          />
        </div>

        <div className="ts-filter-group">
          <label>Categoría ({SYMBOL_CATEGORIES.length})</label>
          <div className="ts-chip-list">
            <button
              type="button"
              className={`ts-chip ${category === 'all' ? 'active' : ''}`}
              onClick={() => setCategory('all')}
            >
              Todas ({ALL_SYMBOLS.length})
            </button>
            {SYMBOL_CATEGORIES.map((c) => {
              const count = ALL_SYMBOLS.filter((s) => s.category === c.id).length;
              return (
                <button
                  key={c.id}
                  type="button"
                  className={`ts-chip ${category === c.id ? 'active' : ''}`}
                  onClick={() => setCategory(c.id)}
                >
                  {c.shortName} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="ts-filter-group">
          <label>Color que ves</label>
          <div className="ts-chip-list">
            <button
              type="button"
              className={`ts-chip ${color === 'all' ? 'active' : ''}`}
              onClick={() => setColor('all')}
            >
              Cualquiera
            </button>
            {(Object.keys(COLOR_HEX) as SymbolColor[]).map((c) => (
              <button
                key={c}
                type="button"
                className={`ts-chip ${color === c ? 'active' : ''}`}
                onClick={() => setColor(c)}
              >
                <span className="ts-color-dot" style={{ background: COLOR_HEX[c] }} />
                {COLOR_SHORT[c]}
              </button>
            ))}
          </div>
        </div>

        <div className="ts-filter-group">
          <label>Forma geométrica</label>
          <div className="ts-chip-list">
            <button
              type="button"
              className={`ts-chip ${shape === 'all' ? 'active' : ''}`}
              onClick={() => setShape('all')}
            >
              Todas
            </button>
            {(Object.keys(SHAPE_LABELS) as SymbolShape[]).map((sh) => (
              <button
                key={sh}
                type="button"
                className={`ts-chip ${shape === sh ? 'active' : ''}`}
                onClick={() => setShape(sh)}
              >
                {SHAPE_LABELS[sh]}
              </button>
            ))}
          </div>
        </div>

        <div className="ts-filter-group">
          <label>Nivel de urgencia</label>
          <div className="ts-chip-list">
            <button
              type="button"
              className={`ts-chip ${urgency === 'all' ? 'active' : ''}`}
              onClick={() => setUrgency('all')}
            >
              Todos
            </button>
            {(Object.keys(URGENCY_LABELS) as SymbolUrgency[]).map((u) => (
              <button
                key={u}
                type="button"
                className={`ts-chip ${urgency === u ? 'active' : ''}`}
                onClick={() => setUrgency(u)}
              >
                {URGENCY_LABELS[u]}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Right Results Workspace */}
      <div>
        {/* Active Quick-Decode Modal Overlay */}
        {selected && (
          <div
            className="ts-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Detalle rápido del símbolo seleccionado"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelected(null);
            }}
          >
            <div className="ts-inspector">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 14 }}>
                <div style={{ display: 'flex', gap: 16, alignItems: 'center', flex: 1, minWidth: 0 }}>
                  <div
                    className="ts-glyph-box"
                    style={{
                      width: 76,
                      height: 76,
                      background: CATEGORY_MAP[selected.category].darkSurface ? '#111317' : '#f5f5f2',
                      borderColor: CATEGORY_MAP[selected.category].darkSurface ? '#2b303b' : '#dcdcd5',
                    }}
                  >
                    <SymbolGlyph
                      glyph={selected.glyph}
                      color={selected.color}
                      size={50}
                      darkSurface={CATEGORY_MAP[selected.category].darkSurface}
                    />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                      <span className="ts-mono-badge">{selected.standard}</span>
                      <span
                        className={`ts-mono-badge ${
                          selected.urgency === 'critico'
                            ? 'ts-badge-crit'
                            : selected.urgency === 'precaucion'
                              ? 'ts-badge-warn'
                              : 'ts-badge-info'
                        }`}
                      >
                        {URGENCY_LABELS[selected.urgency]}
                      </span>
                    </div>
                    <h2 style={{ fontSize: '1.35rem' }}>{selected.name}</h2>
                    <p style={{ margin: '4px 0 0', color: 'var(--ink-muted)', fontSize: '0.92rem' }}>
                      {selected.summary}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  className="ts-btn-outline"
                  style={{ flexShrink: 0, whiteSpace: 'nowrap' }}
                  onClick={() => setSelected(null)}
                  aria-label="Cerrar vista rápida"
                >
                  Cerrar ✕
                </button>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                  gap: 14,
                  marginTop: 16,
                  paddingTop: 16,
                  borderTop: '1px solid var(--border)',
                }}
              >
                <div>
                  <strong style={{ fontSize: '0.82rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                    Qué hacer ahora
                  </strong>
                  <p style={{ margin: '6px 0 0', fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
                    {selected.immediateAction}
                  </p>
                </div>
                <div>
                  <strong style={{ fontSize: '0.82rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', color: 'var(--crit-fg)' }}>
                    Error que debes evitar
                  </strong>
                  <p style={{ margin: '6px 0 0', fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
                    {selected.doNot}
                  </p>
                </div>
              </div>

              <div style={{ marginTop: 18, display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                <a href={`/simbolo/${selected.slug}/`} className="ts-btn-primary">
                  Abrir ficha técnica completa →
                </a>
                <span style={{ fontSize: '0.82rem', color: 'var(--ink-soft)' }}>
                  Color: {COLOR_LABELS[selected.color]}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Results Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 14,
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
            Mostrando <strong>{filtered.length}</strong> de {ALL_SYMBOLS.length} símbolos oficiales
          </span>
          <span style={{ fontSize: '0.82rem', color: 'var(--ink-soft)' }}>
            Haz clic en cualquier ícono para decodificarlo al instante
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="ts-spec-card" style={{ textAlign: 'center', padding: 36 }}>
            <h3 style={{ marginBottom: 8 }}>No encontramos símbolos con esa combinación</h3>
            <p style={{ color: 'var(--ink-muted)', marginBottom: 16 }}>
              Prueba quitar uno de los filtros de color o forma, o busca con una palabra corta como "aceite", "plancha" o "horno".
            </p>
            <button type="button" className="ts-btn-dark" onClick={resetAll}>
              Ver los {ALL_SYMBOLS.length} símbolos
            </button>
          </div>
        ) : (
          <div className="ts-symbol-grid">
            {filtered.map((sym) => {
              const isDark = CATEGORY_MAP[sym.category].darkSurface;
              return (
                <button
                  key={sym.slug}
                  type="button"
                  className={`ts-symbol-card ${isDark ? 'dark-tile' : ''}`}
                  onClick={() => setSelected(sym)}
                  style={
                    selected?.slug === sym.slug
                      ? { outline: '2px solid var(--accent)', borderColor: 'var(--accent)' }
                      : undefined
                  }
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', width: '100%' }}>
                    <div className="ts-glyph-box">
                      <SymbolGlyph glyph={sym.glyph} color={sym.color} size={46} darkSurface={isDark} />
                    </div>
                    <span
                      className={`ts-mono-badge ${
                        sym.urgency === 'critico'
                          ? 'ts-badge-crit'
                          : sym.urgency === 'precaucion'
                            ? 'ts-badge-warn'
                            : 'ts-badge-info'
                      }`}
                    >
                      {sym.urgency === 'critico' ? 'Crítico' : sym.urgency === 'precaucion' ? 'Aviso' : 'Info'}
                    </span>
                  </div>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.98rem', fontFamily: 'var(--font-display)' }}>
                      {sym.shortName}
                    </strong>
                    <span
                      className="ts-card-summary"
                      style={{ color: isDark ? '#9ca3af' : 'var(--ink-muted)' }}
                    >
                      {sym.summary}
                    </span>
                  </div>
                  <div
                    style={{
                      marginTop: 'auto',
                      paddingTop: 6,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      width: '100%',
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      color: isDark ? '#9ca3af' : 'var(--ink-soft)',
                    }}
                  >
                    <span>{CATEGORY_MAP[sym.category].shortName}</span>
                    <span>Decodificar →</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

import { useMemo, useState } from 'react';
import { SYMBOLS_AUTO } from '../data/symbolsAuto';
import { SYMBOLS_LAUNDRY } from '../data/symbolsLaundry';
import { SYMBOLS_APPLIANCES } from '../data/symbolsAppliances';
import { SYMBOLS_PLASTICS } from '../data/symbolsPlastics';
import { URGENCY_LABELS } from '../data/categories';
import SymbolGlyph from './SymbolGlyph';

type SimTab = 'tablero' | 'ropa' | 'horno-plasticos' | 'aire';

const AC_TIPS: Record<string, { temp: string; energy: string; ideal: string }> = {
  'aire-modo-frio-cool': { temp: '23 °C - 25 °C', energy: 'Consumo medio-alto', ideal: 'Días calurosos secos; cada grado debajo de 22 °C sube ~7% el gasto eléctrico.' },
  'aire-modo-calor-heat': { temp: '20 °C - 22 °C', energy: 'Consumo medio', ideal: 'Invierno o mañanas frías; tarda 2-3 minutos en precalentar antes de soplar aire tibio.' },
  'aire-modo-seco-deshumidificador': { temp: '24 °C - 26 °C', energy: 'Bajo consumo (Ahorro)', ideal: 'Climas húmedos o bochorno; quita sensación pegajosa gastando menos que Cool.' },
  'aire-modo-ventilador-fan': { temp: 'Ambiente', energy: 'Muy bajo consumo', ideal: 'Circular aire sin encender el compresor; ideal en noches frescas.' },
  'aire-modo-automatico': { temp: '24 °C fijo', energy: 'Consumo variable', ideal: 'El equipo decide frío o calor según el sensor de la habitación.' },
  'aire-modo-sueno-sleep': { temp: 'Sube 1 °C/h', energy: 'Bajo consumo nocturno', ideal: 'Dormir sin resfriarse ni ruido fuerte; ajusta la temperatura gradualmente.' },
  'aire-oscilacion-swing': { temp: 'Flujo móvil', energy: 'Sin costo extra', ideal: 'Reparte el aire de forma uniforme para evitar chorro directo al cuerpo.' },
};

const QUIZ_POOL = SYMBOLS_AUTO.slice(0, 14);

const PLASTIC_SAFETY: Record<string, { microwave: string; food: string; recycle: string; badge: 'ok' | 'warn' | 'crit' }> = {
  'plastico-1-pet-pete': { microwave: 'No calentar (se deforma)', food: 'Solo uso único frío', recycle: 'Muy alta (contenedor reciclaje)', badge: 'ok' },
  'plastico-2-hdpe-pead': { microwave: 'Solo si indica apto', food: 'Seguro y estable', recycle: 'Muy alta', badge: 'ok' },
  'plastico-3-pvc': { microwave: 'No apto (libera aditivos)', food: 'Evitar con alimentos calientes', recycle: 'Muy baja / difícil', badge: 'crit' },
  'plastico-4-ldpe-pebd': { microwave: 'Evitar calor alto', food: 'Seguro en frío (bolsas/film)', recycle: 'Media (puntos limpios)', badge: 'warn' },
  'plastico-5-pp-polipropileno': { microwave: 'Apto microondas (el más seguro)', food: 'Muy seguro (tuppers/bebés)', recycle: 'Alta y en crecimiento', badge: 'ok' },
  'plastico-6-ps-poliestireno': { microwave: 'Prohibido (libera estireno)', food: 'Evitar calor o grasas', recycle: 'Muy baja', badge: 'crit' },
  'plastico-7-otros-plasticos': { microwave: 'Solo si dice libre de BPA', food: 'Verificar etiqueta del envase', recycle: 'Muy difícil / nula', badge: 'warn' },
};

export default function SymbolSimulators() {
  const [tab, setTab] = useState<SimTab>('tablero');

  // --- SIM 1: AUTO DASHBOARD & QUIZ ---
  const dashSymbols = useMemo(() => SYMBOLS_AUTO.slice(0, 18), []);
  const [activeAuto, setActiveAuto] = useState(dashSymbols[0]);
  const [quizMode, setQuizMode] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizPicked, setQuizPicked] = useState<string | null>(null);

  const currentQuiz = QUIZ_POOL[quizIdx % QUIZ_POOL.length];
  const quizOptions = useMemo(() => {
    const others = QUIZ_POOL.filter((s) => s.slug !== currentQuiz.slug).slice(0, 3);
    const all = [currentQuiz, ...others];
    // Deterministic shuffle per index
    return all.sort((a, b) => ((a.slug.length + quizIdx) % 5) - ((b.slug.length + quizIdx) % 5));
  }, [currentQuiz, quizIdx]);

  const answerQuiz = (slug: string) => {
    if (quizPicked) return;
    setQuizPicked(slug);
    if (slug === currentQuiz.slug) setQuizScore((s) => s + 1);
  };

  const nextQuiz = () => {
    setQuizPicked(null);
    if (quizIdx + 1 >= 10) {
      setQuizIdx(0);
      setQuizScore(0);
      setQuizMode(false);
    } else {
      setQuizIdx((i) => i + 1);
    }
  };

  // --- SIM 2: LAUNDRY TAG BUILDER ---
  const washList = useMemo(() => SYMBOLS_LAUNDRY.filter((s) => s.glyph.startsWith('wash-')).slice(0, 7), []);
  const bleachList = useMemo(() => SYMBOLS_LAUNDRY.filter((s) => s.glyph.startsWith('bleach-')), []);
  const dryList = useMemo(() => SYMBOLS_LAUNDRY.filter((s) => s.glyph.startsWith('dry-')).slice(0, 6), []);
  const ironList = useMemo(() => SYMBOLS_LAUNDRY.filter((s) => s.glyph.startsWith('iron-')), []);

  const [selWash, setSelWash] = useState(washList[1] || washList[0]);
  const [selBleach, setSelBleach] = useState(bleachList[2] || bleachList[0]);
  const [selDry, setSelDry] = useState(dryList[3] || dryList[0]);
  const [selIron, setSelIron] = useState(ironList[0]);

  // --- SIM 3: OVEN DIAL & PLASTICS 1-7 ---
  const ovenList = useMemo(() => SYMBOLS_APPLIANCES.filter((s) => s.glyph.startsWith('oven-')).slice(0, 9), []);
  const plasticList = useMemo(() => SYMBOLS_PLASTICS.filter((s) => s.glyph.startsWith('plastic-')), []);
  const [selOven, setSelOven] = useState(ovenList[6] || ovenList[0]);
  const [selPlastic, setSelPlastic] = useState(plasticList[4] || plasticList[0]);

  // --- SIM 4: AC REMOTE CONTROL ---
  const acList = useMemo(() => SYMBOLS_APPLIANCES.filter((s) => s.glyph.startsWith('ac-')), []);
  const [selAc, setSelAc] = useState(acList[0]);
  const [acTemp, setAcTemp] = useState(24);

  return (
    <div>
      <div className="ts-sim-tabs" role="tablist" aria-label="Simuladores interactivos">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'tablero'}
          className={`ts-sim-tab ${tab === 'tablero' ? 'active' : ''}`}
          onClick={() => setTab('tablero')}
        >
          1. Tablero del Auto + Quiz
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'ropa'}
          className={`ts-sim-tab ${tab === 'ropa' ? 'active' : ''}`}
          onClick={() => setTab('ropa')}
        >
          2. Etiqueta de Ropa (Lavado)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'horno-plasticos'}
          className={`ts-sim-tab ${tab === 'horno-plasticos' ? 'active' : ''}`}
          onClick={() => setTab('horno-plasticos')}
        >
          3. Horno y Plásticos 1-7
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'aire'}
          className={`ts-sim-tab ${tab === 'aire' ? 'active' : ''}`}
          onClick={() => setTab('aire')}
        >
          4. Control Aire Acondicionado
        </button>
      </div>

      {/* SIMULATOR 1: AUTOMOTIVE DASHBOARD */}
      {tab === 'tablero' && (
        <div style={{ display: 'grid', gap: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <h2 style={{ fontSize: '1.35rem' }}>Simulador de Tablero Automotriz (ISO 2575)</h2>
              <p style={{ margin: '4px 0 0', color: 'var(--ink-muted)', fontSize: '0.9rem' }}>
                Enciende cualquier testigo del panel oscuro para ver su diagnóstico o ponte a prueba en el Quiz de 10 luces.
              </p>
            </div>
            <button
              type="button"
              className={quizMode ? 'ts-btn-outline' : 'ts-btn-primary'}
              onClick={() => {
                setQuizMode(!quizMode);
                setQuizIdx(0);
                setQuizScore(0);
                setQuizPicked(null);
              }}
            >
              {quizMode ? 'Volver al modo explorar' : 'Iniciar Quiz Rápido (10 luces) →'}
            </button>
          </div>

          {!quizMode ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', gap: 18 }}>
              <div className="ts-dash-console">
                <div className="ts-cluster-head">
                  <span>Panel de Instrumentos · Haz clic en un testigo</span>
                  <span>{dashSymbols.length} LEDs</span>
                </div>
                <div className="ts-dash-led-grid">
                  {dashSymbols.map((sym) => {
                    const isLit = activeAuto.slug === sym.slug;
                    return (
                      <button
                        key={sym.slug}
                        type="button"
                        className={`ts-dash-led-btn ${isLit ? 'lit' : ''}`}
                        onClick={() => setActiveAuto(sym)}
                        aria-label={sym.name}
                      >
                        <SymbolGlyph glyph={sym.glyph} color={sym.color} size={34} darkSurface={true} />
                        <span style={{ fontSize: '0.64rem', fontFamily: 'var(--font-mono)', lineHeight: 1.2 }}>
                          {sym.shortName}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <article className="ts-spec-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <div className="ts-glyph-box led-well">
                    <SymbolGlyph glyph={activeAuto.glyph} color={activeAuto.color} size={46} darkSurface={true} />
                  </div>
                  <div>
                    <span
                      className={`ts-mono-badge ${
                        activeAuto.urgency === 'critico'
                          ? 'ts-badge-crit'
                          : activeAuto.urgency === 'precaucion'
                            ? 'ts-badge-warn'
                            : 'ts-badge-info'
                      }`}
                    >
                      {URGENCY_LABELS[activeAuto.urgency]}
                    </span>
                    <h3 style={{ fontSize: '1.2rem', marginTop: 6 }}>{activeAuto.name}</h3>
                  </div>
                </div>

                <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.94rem' }}>{activeAuto.meaning}</p>

                <div style={{ padding: 14, borderRadius: 8, background: 'var(--ok-bg)', border: '1px solid var(--ok-bd)' }}>
                  <strong style={{ fontSize: '0.8rem', color: 'var(--ok-fg)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                    Qué hacer ahora
                  </strong>
                  <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: 'var(--ink)' }}>{activeAuto.immediateAction}</p>
                </div>

                <div style={{ padding: 14, borderRadius: 8, background: 'var(--crit-bg)', border: '1px solid var(--crit-bd)' }}>
                  <strong style={{ fontSize: '0.8rem', color: 'var(--crit-fg)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                    Qué NO hacer
                  </strong>
                  <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: 'var(--ink)' }}>{activeAuto.doNot}</p>
                </div>

                <a href={`/simbolo/${activeAuto.slug}/`} className="ts-btn-dark" style={{ marginTop: 'auto' }}>
                  Ver ficha completa ({activeAuto.standard}) →
                </a>
              </article>
            </div>
          ) : (
            <div className="ts-spec-card" style={{ maxWidth: 680, margin: '0 auto', width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <span className="ts-mono-badge">Pregunta {quizIdx + 1} de 10</span>
                <span className="ts-mono-badge ts-badge-ok">Aciertos: {quizScore}</span>
              </div>

              <div className="ts-dash-console" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 28, marginBottom: 18 }}>
                <SymbolGlyph glyph={currentQuiz.glyph} color={currentQuiz.color} size={74} darkSurface={true} />
                <span style={{ marginTop: 12, fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#9ca3af' }}>
                  ¿Qué significa esta luz encendida en el tablero?
                </span>
              </div>

              <div style={{ display: 'grid', gap: 10 }}>
                {quizOptions.map((opt) => {
                  const isCorrect = opt.slug === currentQuiz.slug;
                  const isSelected = quizPicked === opt.slug;
                  let bg = 'var(--surface)';
                  let bd = 'var(--border-strong)';
                  if (quizPicked) {
                    if (isCorrect) {
                      bg = 'var(--ok-bg)';
                      bd = 'var(--ok-fg)';
                    } else if (isSelected) {
                      bg = 'var(--crit-bg)';
                      bd = 'var(--crit-fg)';
                    }
                  }
                  return (
                    <button
                      key={opt.slug}
                      type="button"
                      onClick={() => answerQuiz(opt.slug)}
                      style={{
                        textAlign: 'left',
                        padding: '12px 14px',
                        borderRadius: 8,
                        border: `2px solid ${bd}`,
                        background: bg,
                        cursor: quizPicked ? 'default' : 'pointer',
                        fontWeight: 600,
                        fontSize: '0.92rem',
                        color: 'var(--ink)',
                      }}
                    >
                      {opt.name}
                    </button>
                  );
                })}
              </div>

              {quizPicked && (
                <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-muted)', flex: 1 }}>
                    <strong>Acción:</strong> {currentQuiz.immediateAction}
                  </p>
                  <button type="button" className="ts-btn-primary" onClick={nextQuiz}>
                    {quizIdx + 1 >= 10 ? 'Finalizar Quiz' : 'Siguiente luz →'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* SIMULATOR 2: LAUNDRY CARE TAG BUILDER */}
      {tab === 'ropa' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(310px, 100%), 1fr))', gap: 20 }}>
          <div className="ts-spec-card" style={{ display: 'grid', gap: 16 }}>
            <div>
              <h2 style={{ fontSize: '1.25rem' }}>Armador de Etiqueta de Ropa (ISO 3758)</h2>
              <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                Selecciona los 4 íconos impresos en la etiqueta de tu prenda para obtener la receta exacta de lavado.
              </p>
            </div>

            <div>
              <strong style={{ display: 'block', fontSize: '0.76rem', fontFamily: 'var(--font-mono)', marginBottom: 8 }}>1. LAVADO (CUBETA)</strong>
              <div className="ts-chip-list">
                {washList.map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    className={`ts-chip ${selWash.slug === item.slug ? 'active' : ''}`}
                    onClick={() => setSelWash(item)}
                  >
                    {item.shortName}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <strong style={{ display: 'block', fontSize: '0.76rem', fontFamily: 'var(--font-mono)', marginBottom: 8 }}>2. BLANQUEADO (TRIÁNGULO)</strong>
              <div className="ts-chip-list">
                {bleachList.map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    className={`ts-chip ${selBleach.slug === item.slug ? 'active' : ''}`}
                    onClick={() => setSelBleach(item)}
                  >
                    {item.shortName}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <strong style={{ display: 'block', fontSize: '0.76rem', fontFamily: 'var(--font-mono)', marginBottom: 8 }}>3. SECADO (CUADRADO)</strong>
              <div className="ts-chip-list">
                {dryList.map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    className={`ts-chip ${selDry.slug === item.slug ? 'active' : ''}`}
                    onClick={() => setSelDry(item)}
                  >
                    {item.shortName}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <strong style={{ display: 'block', fontSize: '0.76rem', fontFamily: 'var(--font-mono)', marginBottom: 8 }}>4. PLANCHADO (PLANCHA)</strong>
              <div className="ts-chip-list">
                {ironList.map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    className={`ts-chip ${selIron.slug === item.slug ? 'active' : ''}`}
                    onClick={() => setSelIron(item)}
                  >
                    {item.shortName}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="ts-spec-card" style={{ display: 'grid', gap: 16, alignContent: 'start' }}>
            <div className="ts-care-tag">
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-soft)', textAlign: 'center', letterSpacing: '0.08em' }}>
                ETIQUETA SIMULADA · ISO 3758
              </span>
              <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', padding: '10px 0' }}>
                <SymbolGlyph glyph={selWash.glyph} color="negro" size={48} />
                <SymbolGlyph glyph={selBleach.glyph} color="negro" size={48} />
                <SymbolGlyph glyph={selDry.glyph} color="negro" size={48} />
                <SymbolGlyph glyph={selIron.glyph} color="negro" size={48} />
              </div>
            </div>

            <h3 style={{ fontSize: '1.1rem' }}>Receta de lavado seguro para tu prenda</h3>
            <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 10, fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
              <li><strong>Lavado:</strong> {selWash.immediateAction}</li>
              <li><strong>Lejía / Cloro:</strong> {selBleach.immediateAction}</li>
              <li><strong>Secado:</strong> {selDry.immediateAction}</li>
              <li><strong>Plancha:</strong> {selIron.immediateAction}</li>
            </ul>
          </div>
        </div>
      )}

      {/* SIMULATOR 3: OVEN DIAL & PLASTICS 1-7 */}
      {tab === 'horno-plasticos' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(310px, 100%), 1fr))', gap: 20 }}>
          {/* Oven Dial Simulator */}
          <article className="ts-spec-card" style={{ display: 'grid', gap: 14, alignContent: 'start' }}>
            <span className="ts-mono-badge">IEC 60417 · Horno Eléctrico</span>
            <h2 style={{ fontSize: '1.25rem' }}>Selector de Modos del Horno</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {ovenList.map((ov) => (
                <button
                  key={ov.slug}
                  type="button"
                  onClick={() => setSelOven(ov)}
                  style={{
                    padding: 10,
                    borderRadius: 8,
                    border: selOven.slug === ov.slug ? '2px solid var(--accent)' : '1px solid var(--border)',
                    background: selOven.slug === ov.slug ? 'var(--accent-soft)' : 'var(--bg)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 4,
                    cursor: 'pointer',
                  }}
                >
                  <SymbolGlyph glyph={ov.glyph} color="negro" size={34} />
                  <span style={{ fontSize: '0.7rem', fontWeight: 600, textAlign: 'center' }}>{ov.shortName}</span>
                </button>
              ))}
            </div>
            <div style={{ padding: 14, borderRadius: 8, background: 'var(--bg)', border: '1px solid var(--border)' }}>
              <strong style={{ display: 'block', fontSize: '1rem', marginBottom: 4 }}>{selOven.name}</strong>
              <p style={{ margin: '0 0 8px', fontSize: '0.88rem', color: 'var(--ink-muted)' }}>{selOven.meaning}</p>
              <p style={{ margin: 0, fontSize: '0.84rem' }}><strong>Uso ideal:</strong> {selOven.immediateAction}</p>
            </div>
          </article>

          {/* Plastics 1-7 Traffic Light */}
          <article className="ts-spec-card" style={{ display: 'grid', gap: 14, alignContent: 'start' }}>
            <span className="ts-mono-badge">RIC / SPI · Códigos 1 al 7</span>
            <h2 style={{ fontSize: '1.25rem' }}>Semáforo de Plásticos (Microondas y Reciclaje)</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(76px, 1fr))', gap: 8 }}>
              {plasticList.map((pl) => (
                <button
                  key={pl.slug}
                  type="button"
                  onClick={() => setSelPlastic(pl)}
                  style={{
                    padding: 10,
                    borderRadius: 8,
                    border: selPlastic.slug === pl.slug ? '2px solid var(--ink)' : '1px solid var(--border)',
                    background: selPlastic.slug === pl.slug ? 'var(--surface-alt)' : 'var(--bg)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 4,
                    cursor: 'pointer',
                  }}
                >
                  <SymbolGlyph glyph={pl.glyph} color={pl.color} size={34} />
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>{pl.shortName}</span>
                </button>
              ))}
            </div>

            {(() => {
              const info = PLASTIC_SAFETY[selPlastic.slug];
              return (
                <div style={{ padding: 14, borderRadius: 8, background: 'var(--bg)', border: '1px solid var(--border)', display: 'grid', gap: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <strong style={{ fontSize: '1rem' }}>{selPlastic.name}</strong>
                    {info && (
                      <span className={`ts-mono-badge ts-badge-${info.badge}`}>
                        {info.badge === 'ok' ? 'Uso seguro' : info.badge === 'warn' ? 'Precaución' : 'Evitar calor'}
                      </span>
                    )}
                  </div>
                  {info && (
                    <table className="ts-spec-table" style={{ fontSize: '0.84rem' }}>
                      <tbody>
                        <tr>
                          <th>Microondas</th>
                          <td>{info.microwave}</td>
                        </tr>
                        <tr>
                          <th>Alimentos</th>
                          <td>{info.food}</td>
                        </tr>
                        <tr>
                          <th>Reciclabilidad</th>
                          <td>{info.recycle}</td>
                        </tr>
                      </tbody>
                    </table>
                  )}
                  <a href={`/simbolo/${selPlastic.slug}/`} style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent)' }}>
                    Ver ficha completa de {selPlastic.shortName} →
                  </a>
                </div>
              );
            })()}
          </article>
        </div>
      )}

      {/* SIMULATOR 4: AC REMOTE CONTROL */}
      {tab === 'aire' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', gap: 20 }}>
          <div className="ts-spec-card" style={{ maxWidth: 380, width: '100%', margin: '0 auto', background: '#f0f2f5', border: '2px solid #cbd5e1' }}>
            <div
              style={{
                background: '#d8e3d5',
                border: '2px solid #94a3b8',
                borderRadius: 10,
                padding: '16px 18px',
                fontFamily: 'var(--font-mono)',
                color: '#1e293b',
                marginBottom: 16,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.72rem', marginBottom: 8 }}>
                <span>MODO ACTIVO: {selAc.shortName.toUpperCase()}</span>
                <span>IEC 60417</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <SymbolGlyph glyph={selAc.glyph} color="negro" size={44} />
                <strong style={{ fontSize: '2.3rem', letterSpacing: '-0.04em' }}>{acTemp}°C</strong>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 14 }}>
              <button type="button" className="ts-btn-outline" onClick={() => setAcTemp((t) => Math.max(16, t - 1))}>
                − Bajar °C
              </button>
              <button type="button" className="ts-btn-outline" onClick={() => setAcTemp((t) => Math.min(30, t + 1))}>
                + Subir °C
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {acList.map((ac) => (
                <button
                  key={ac.slug}
                  type="button"
                  onClick={() => setSelAc(ac)}
                  style={{
                    padding: '10px 6px',
                    borderRadius: 8,
                    border: selAc.slug === ac.slug ? '2px solid var(--accent)' : '1px solid #cbd5e1',
                    background: selAc.slug === ac.slug ? '#ffffff' : '#e2e8f0',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 4,
                    cursor: 'pointer',
                  }}
                >
                  <SymbolGlyph glyph={ac.glyph} color={ac.color} size={28} />
                  <span style={{ fontSize: '0.68rem', fontWeight: 700, textAlign: 'center' }}>{ac.shortName}</span>
                </button>
              ))}
            </div>
          </div>

          <article className="ts-spec-card" style={{ display: 'grid', gap: 14, alignContent: 'start' }}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <div className="ts-glyph-box">
                <SymbolGlyph glyph={selAc.glyph} color={selAc.color} size={46} />
              </div>
              <div>
                <span className="ts-mono-badge">{selAc.standard}</span>
                <h2 style={{ fontSize: '1.3rem', marginTop: 6 }}>{selAc.name}</h2>
              </div>
            </div>
            <p style={{ margin: 0, color: 'var(--ink-muted)' }}>{selAc.meaning}</p>
            {AC_TIPS[selAc.slug] && (
              <table className="ts-spec-table">
                <tbody>
                  <tr>
                    <th>Rango recomendado</th>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{AC_TIPS[selAc.slug].temp}</td>
                  </tr>
                  <tr>
                    <th>Consumo eléctrico</th>
                    <td>{AC_TIPS[selAc.slug].energy}</td>
                  </tr>
                  <tr>
                    <th>Cuándo usarlo</th>
                    <td>{AC_TIPS[selAc.slug].ideal}</td>
                  </tr>
                </tbody>
              </table>
            )}
            <a href={`/simbolo/${selAc.slug}/`} className="ts-btn-dark" style={{ justifySelf: 'start' }}>
              Ver ficha técnica completa →
            </a>
          </article>
        </div>
      )}
    </div>
  );
}

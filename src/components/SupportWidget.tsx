import { useState } from 'react';
import { SITE } from '../config/site';

const TIERS = [
  { amount: 3, label: '$3 USD', desc: 'Cubre 1 día de CDN y ancho de banda' },
  { amount: 5, label: '$5 USD', desc: 'Financia la verificación de 5 normas ISO nuevas', popular: true },
  { amount: 12, label: '$12 USD', desc: 'Mantiene el servidor y dominio libre de suscripciones' },
];

export default function SupportWidget() {
  const [copied, setCopied] = useState(false);

  const copyBinance = async () => {
    try {
      await navigator.clipboard.writeText(SITE.binanceId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      {/* Goal Progress */}
      <div className="ts-spec-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap', gap: 8 }}>
          <strong style={{ fontFamily: 'var(--font-display)' }}>Meta de catálogo técnico abierto</strong>
          <span className="ts-mono-badge ts-badge-ok">122 / 200 símbolos ISO verificados</span>
        </div>
        <div style={{ height: 10, background: 'var(--surface-alt)', borderRadius: 99, overflow: 'hidden', border: '1px solid var(--border)' }}>
          <div style={{ width: '61%', height: '100%', background: 'var(--accent)' }} />
        </div>
        <p style={{ margin: '10px 0 0', fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
          Todo el decodificador y las 122 fichas ya son gratis y sin registro. Si esta guía te ahorró una avería o una
          prenda dañada, puedes apoyar el mantenimiento mensual del proyecto.
        </p>
      </div>

      {/* Two Global Payment Methods */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(290px, 100%), 1fr))', gap: 16 }}>
        {/* Card / Apple Pay via Gumroad */}
        <article className="ts-spec-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <span className="ts-mono-badge ts-badge-info">Opción 1 · Tarjeta / Apple Pay / Google Pay</span>
          <h2 style={{ fontSize: '1.2rem' }}>Aporte rápido con tarjeta</h2>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
            Procesado de forma segura por Gumroad en tu moneda local. Sin suscripciones ni cargos recurrentes.
          </p>
          <div style={{ display: 'grid', gap: 8 }}>
            {TIERS.map((t) => (
              <a
                key={t.amount}
                href={SITE.donationUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  padding: '10px 12px',
                  borderRadius: '8px',
                  border: t.popular ? '2px solid var(--accent)' : '1px solid var(--border)',
                  background: t.popular ? 'var(--accent-soft)' : 'var(--bg)',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.92rem' }}>{t.label}</strong>
                  <span style={{ display: 'block', fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{t.desc}</span>
                </div>
                <span style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--accent)', whiteSpace: 'nowrap', flexShrink: 0 }}>Elegir →</span>
              </a>
            ))}
          </div>
          <a
            href={SITE.donationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ts-btn-primary"
            style={{ marginTop: 'auto' }}
          >
            Apoyar con Tarjeta / Gumroad →
          </a>
        </article>

        {/* Binance Pay */}
        <article className="ts-spec-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <span className="ts-mono-badge ts-badge-warn">Opción 2 · Cripto sin comisiones</span>
          <h2 style={{ fontSize: '1.2rem' }}>Binance Pay (Global 0% comisión)</h2>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
            Si usas Binance, puedes enviar cualquier monto en USDT o USDC desde la app en <strong>Pay → Enviar → Binance ID</strong>.
          </p>
          <div
            style={{
              background: 'var(--bg)',
              border: '1px solid var(--border-strong)',
              borderRadius: '8px',
              padding: '14px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <div>
              <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                BINANCE ID (UID)
              </span>
              <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', letterSpacing: '0.04em' }}>
                {SITE.binanceId}
              </strong>
            </div>
            <button type="button" className="ts-btn-dark" onClick={copyBinance}>
              {copied ? 'Copiado ✓' : 'Copiar ID'}
            </button>
          </div>
          <p style={{ margin: 'auto 0 0', fontSize: '0.8rem', color: 'var(--ink-soft)' }}>
            El Binance ID es público solo para recibir envíos dentro de Binance Pay; nunca solicitamos datos bancarios ni contraseñas.
          </p>
        </article>
      </div>
    </div>
  );
}

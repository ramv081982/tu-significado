import type { SymbolColor } from '../data/types';

interface Props {
  glyph: string;
  color: SymbolColor;
  size?: number;
  darkSurface?: boolean;
}

function getStrokeColor(color: SymbolColor, darkSurface: boolean): string {
  if (darkSurface) {
    if (color === 'rojo') return '#EF4444';
    if (color === 'ambar') return '#F59E0B';
    if (color === 'verde') return '#22C55E';
    if (color === 'azul') return '#3B82F6';
    return '#E5E7EB';
  }
  if (color === 'rojo') return '#DC2626';
  if (color === 'ambar') return '#D97706';
  if (color === 'verde') return '#059669';
  if (color === 'azul') return '#2563EB';
  return '#141413';
}

export default function SymbolGlyph({ glyph, color, size = 38, darkSurface = false }: Props) {
  const stroke = getStrokeColor(color, darkSurface);
  const glow = darkSurface ? { filter: `drop-shadow(0 0 6px ${stroke}88)` } : undefined;
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke,
    strokeWidth: 2.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    style: glow,
    'aria-hidden': true,
  };

  // --- AUTOMOTIVE DASHBOARD (ISO 2575) ---
  if (glyph === 'auto-oil') {
    return (
      <svg {...common}>
        <path d="M8 28h18l8-7 5 2-2 3-11 8H11l-3-6z" />
        <path d="M14 22h10M19 22v6M8 28l-3-5h5" />
        <path d="M40 28c1.5 2.5 2 4 2 5a2 2 0 0 1-4 0c0-1 .5-2.5 2-5z" fill={stroke} stroke="none" />
      </svg>
    );
  }
  if (glyph === 'auto-temp') {
    return (
      <svg {...common}>
        <path d="M24 8v20" />
        <circle cx="24" cy="31" r="3.5" fill={stroke} />
        <path d="M24 14h6M24 19h6M24 24h6" />
        <path d="M8 37c3-2 6 2 9 0s6 2 9 0 6 2 9 0 3 1 5 0" />
      </svg>
    );
  }
  if (glyph === 'auto-battery') {
    return (
      <svg {...common}>
        <rect x="8" y="16" width="32" height="20" rx="2" />
        <path d="M14 16v-4h5v4M29 16v-4h5v4" />
        <path d="M13 26h6M29 26h6M32 23v6" />
      </svg>
    );
  }
  if (glyph === 'auto-brake' || glyph === 'auto-park' || glyph === 'auto-abs' || glyph === 'auto-brakepad') {
    const label = glyph === 'auto-park' ? 'P' : glyph === 'auto-abs' ? 'ABS' : '!';
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="11" />
        <path d="M9 13a18 18 0 0 0 0 22M39 13a18 18 0 0 1 0 22" strokeDasharray={glyph === 'auto-brakepad' ? '4 3' : undefined} />
        {glyph !== 'auto-brakepad' && (
          <text x="24" y="28.5" textAnchor="middle" fill={stroke} stroke="none" fontSize={label === 'ABS' ? '9' : '15'} fontWeight="700" fontFamily="monospace">
            {label}
          </text>
        )}
      </svg>
    );
  }
  if (glyph === 'auto-airbag') {
    return (
      <svg {...common}>
        <circle cx="30" cy="13" r="3.5" />
        <path d="M30 19l-4 11h-9l-3 7M29 21l-7 3" />
        <circle cx="16" cy="20" r="6" />
      </svg>
    );
  }
  if (glyph === 'auto-seatbelt') {
    return (
      <svg {...common}>
        <circle cx="24" cy="11" r="4" />
        <path d="M16 20h16v17H16z" />
        <path d="M14 18l20 18" strokeWidth="3.5" />
      </svg>
    );
  }
  if (glyph === 'auto-door' || glyph === 'auto-hood') {
    return (
      <svg {...common}>
        <rect x="16" y="10" width="16" height="28" rx="5" />
        <path d="M16 19l-8-4M32 19l8-4" />
        {glyph === 'auto-hood' && <path d="M18 10l6-5 6 5" />}
      </svg>
    );
  }
  if (glyph === 'auto-steering') {
    return (
      <svg {...common}>
        <circle cx="21" cy="24" r="12" />
        <circle cx="21" cy="24" r="3" />
        <path d="M9 24h9M24 24h9M21 27v9M38 15v10M38 30v1" />
      </svg>
    );
  }
  if (glyph === 'auto-engine') {
    return (
      <svg {...common}>
        <path d="M15 14h14M22 14v4M12 18h20l3 5h5v11h-5l-3 3H15l-4-4v-9l1-6zM8 21v10M8 26h3" />
      </svg>
    );
  }
  if (glyph === 'auto-tpms') {
    return (
      <svg {...common}>
        <path d="M14 12c-5 5-5 19 0 24h20c5-5 5-19 0-24" />
        <path d="M17 36v3M24 36v3M31 36v3M24 17v9M24 30v1" />
      </svg>
    );
  }
  if (glyph === 'auto-esp') {
    return (
      <svg {...common}>
        <path d="M14 21l3-7h14l3 7H14zM12 21h24v6H12z" />
        <path d="M14 31c-2 3 2 5 0 8M34 31c-2 3 2 5 0 8" />
      </svg>
    );
  }
  if (glyph === 'auto-fuel') {
    return (
      <svg {...common}>
        <rect x="11" y="10" width="16" height="27" rx="2" />
        <path d="M15 15h8v7h-8zM9 37h20M27 16l6 4v11a3 3 0 0 0 6 0V19l-4-5" />
      </svg>
    );
  }
  if (glyph === 'auto-dpf') {
    return (
      <svg {...common}>
        <rect x="12" y="16" width="24" height="16" rx="2" />
        <path d="M7 24h5M36 24h5M18 21h2M23 21h2M28 21h2M18 27h2M23 27h2M28 27h2" />
      </svg>
    );
  }
  if (glyph === 'auto-glowplug') {
    return (
      <svg {...common}>
        <path d="M8 24h7c0-6 6-6 6 0s-6 6-2 6 8-12 8-6-6 6-2 6 8-12 8-6h7" />
      </svg>
    );
  }
  if (glyph === 'auto-washer') {
    return (
      <svg {...common}>
        <path d="M9 17c9-6 21-6 30 0l-5 15c-6-3-14-3-20 0L9 17z" />
        <path d="M24 32V20M24 20c-3-4-7-4-9-1M24 20c3-4 7-4 9-1" />
      </svg>
    );
  }
  if (glyph === 'auto-gear') {
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="11" strokeDasharray="5 3" />
        <path d="M24 17v9M24 30v1" />
      </svg>
    );
  }
  if (glyph === 'auto-adblue') {
    return (
      <svg {...common}>
        <path d="M14 29c0-6 4-11 4-11s4 5 4 11a4 4 0 0 1-8 0z" />
        <path d="M27 15h11M27 22h11M27 29h8" />
      </svg>
    );
  }
  if (glyph === 'auto-key') {
    return (
      <svg {...common}>
        <circle cx="16" cy="24" r="6" />
        <path d="M22 24h18M34 24v5M38 24v4" />
      </svg>
    );
  }
  if (glyph === 'auto-bulb') {
    return (
      <svg {...common}>
        <path d="M18 30a9 9 0 1 1 12 0l-2 4h-8l-2-4zM20 38h8M24 19v6M24 28v1" />
      </svg>
    );
  }
  if (glyph === 'auto-triangle' || glyph === 'iso-general') {
    return (
      <svg {...common}>
        <path d="M24 9L41 38H7L24 9z" />
        <path d="M24 20v8M24 33v1" />
      </svg>
    );
  }
  if (glyph === 'auto-lane') {
    return (
      <svg {...common}>
        <path d="M12 38l5-28M36 38l-5-28" />
        <rect x="20" y="21" width="8" height="12" rx="2" />
      </svg>
    );
  }
  if (glyph === 'auto-collision') {
    return (
      <svg {...common}>
        <path d="M10 34l3-8h10l3 8H10zM29 14l-4 7 6 1-4 7M34 15l4-3M37 22h4" />
      </svg>
    );
  }
  if (glyph === 'auto-wrench') {
    return (
      <svg {...common}>
        <path d="M31 11a7 7 0 0 0-8 9l-11 11a3 3 0 1 0 4 4l11-11a7 7 0 0 0 9-8l-4 4-4-4 3-5z" />
      </svg>
    );
  }
  if (glyph === 'auto-highbeam' || glyph === 'auto-lowbeam' || glyph === 'auto-fog') {
    return (
      <svg {...common}>
        <path d="M25 14c8 0 14 4.5 14 10s-6 10-14 10V14z" />
        {glyph === 'auto-highbeam' && <path d="M9 17h11M9 24h11M9 31h11" />}
        {glyph === 'auto-lowbeam' && <path d="M10 19l10-3M10 26l10-3M10 33l10-3" />}
        {glyph === 'auto-fog' && <path d="M10 18l10-2M10 25l10-2M10 32l10-2M14 14c-2 4 2 6 0 10s2 6 0 10" />}
      </svg>
    );
  }
  if (glyph === 'auto-turn') {
    return (
      <svg {...common}>
        <path d="M19 24H8l6-7M8 24l6 7M29 24h11l-6-7M40 24l-6 7" />
      </svg>
    );
  }
  if (glyph === 'auto-cruise') {
    return (
      <svg {...common}>
        <path d="M11 32a14 14 0 1 1 26 0" />
        <path d="M24 27l7-9M10 14l5 5" />
      </svg>
    );
  }

  // --- LAUNDRY CARE (ISO 3758 / GINETEX) ---
  if (glyph.startsWith('wash-')) {
    const temp = glyph.replace('wash-', '');
    const isNum = ['30', '40', '60', '95'].includes(temp);
    return (
      <svg {...common}>
        <path d="M8 17l4 17h24l4-17" />
        <path d="M10 21c4-2 8 2 14 0s10 2 14 0" />
        {isNum && (
          <text x="24" y="31" textAnchor="middle" fill={stroke} stroke="none" fontSize="11" fontWeight="700" fontFamily="monospace">
            {temp}°
          </text>
        )}
        {glyph === 'wash-gentle' && <path d="M13 39h22" />}
        {glyph === 'wash-very-gentle' && <path d="M13 38h22M13 42h22" />}
        {glyph === 'wash-hand' && <path d="M21 12v14M25 10v16M29 12v13M18 22l3 5h8l2-5" />}
        {glyph === 'wash-no' && <path d="M10 12l28 28M38 12L10 40" />}
        {glyph === 'wash-nowring' && (
          <>
            <path d="M10 24c4-6 10-6 14 0s10 6 14 0M10 24c4 6 10 6 14 0s10-6 14 0" />
            <path d="M10 12l28 28M38 12L10 40" />
          </>
        )}
      </svg>
    );
  }
  if (glyph.startsWith('bleach-')) {
    return (
      <svg {...common}>
        <path d="M24 10L40 37H8L24 10z" />
        {glyph === 'bleach-nonchlorine' && <path d="M18 37l9-16M25 37l6-11" />}
        {glyph === 'bleach-no' && <path d="M10 12l28 28M38 12L10 40" />}
      </svg>
    );
  }
  if (glyph.startsWith('dry-')) {
    return (
      <svg {...common}>
        <rect x="10" y="10" width="28" height="28" rx="2" />
        {(glyph === 'dry-tumble' || glyph === 'dry-low' || glyph === 'dry-normal' || glyph === 'dry-no') && (
          <circle cx="24" cy="24" r="10" />
        )}
        {glyph === 'dry-low' && <circle cx="24" cy="24" r="2" fill={stroke} />}
        {glyph === 'dry-normal' && (
          <>
            <circle cx="20" cy="24" r="2" fill={stroke} />
            <circle cx="28" cy="24" r="2" fill={stroke} />
          </>
        )}
        {glyph === 'dry-no' && <path d="M9 9l30 30M39 9L9 39" />}
        {glyph === 'dry-line' && <path d="M12 14c6 6 18 6 24 0" />}
        {glyph === 'dry-flat' && <path d="M15 24h18" />}
        {glyph === 'dry-drip' && <path d="M18 16v16M24 16v16M30 16v16" />}
        {glyph === 'dry-shade' && <path d="M10 21l11-11M10 29l19-19" />}
      </svg>
    );
  }
  if (glyph.startsWith('iron-')) {
    return (
      <svg {...common}>
        <path d="M15 17h18l4 15H10c0-7 5-10 14-10h11" />
        {glyph === 'iron-low' && <circle cx="24" cy="27" r="1.8" fill={stroke} />}
        {glyph === 'iron-med' && (
          <>
            <circle cx="20" cy="27" r="1.8" fill={stroke} />
            <circle cx="28" cy="27" r="1.8" fill={stroke} />
          </>
        )}
        {glyph === 'iron-high' && (
          <>
            <circle cx="17" cy="27" r="1.8" fill={stroke} />
            <circle cx="24" cy="27" r="1.8" fill={stroke} />
            <circle cx="31" cy="27" r="1.8" fill={stroke} />
          </>
        )}
        {glyph === 'iron-no' && <path d="M10 12l28 28M38 12L10 40" />}
      </svg>
    );
  }
  if (glyph === 'dryclean-no') {
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="13" />
        <path d="M10 10l28 28M38 10L10 38" />
      </svg>
    );
  }

  // --- APPLIANCES (OVEN / AC / WASHER · IEC 60417) ---
  if (glyph.startsWith('oven-')) {
    return (
      <svg {...common}>
        <rect x="9" y="9" width="30" height="30" rx="3" />
        {(glyph === 'oven-conventional' || glyph === 'oven-top') && <path d="M15 15h18" strokeWidth="3" />}
        {(glyph === 'oven-conventional' || glyph === 'oven-bottom' || glyph === 'oven-pizza') && <path d="M15 33h18" strokeWidth="3" />}
        {(glyph === 'oven-grill' || glyph === 'oven-grill-full' || glyph === 'oven-turbo-grill') && (
          <path d="M14 15l3 3 3-3 4 3 4-3 3 3 3-3" />
        )}
        {glyph === 'oven-grill-full' && <path d="M14 20l3 3 3-3 4 3 4-3 3 3 3-3" />}
        {(glyph === 'oven-convection' || glyph === 'oven-turbo-grill' || glyph === 'oven-pizza') && (
          <>
            <circle cx="24" cy="25" r="2" fill={stroke} />
            <path d="M24 23c-3-4-7-1-5 2M24 27c3 4 7 1 5-2M22 25c-4 3-1 7 2 5M26 25c4-3 1-7-2-5" />
          </>
        )}
        {glyph === 'oven-defrost' && <path d="M24 14v12M19 18l10 4M29 18l-10 4M24 31c2 2 2 4 0 5s-2-3 0-5z" />}
        {glyph === 'oven-steam' && <path d="M18 32c-2-4 2-6 0-10M24 32c-2-4 2-6 0-10M30 32c-2-4 2-6 0-10" />}
        {glyph === 'oven-pyrolysis' && (
          <>
            <circle cx="18" cy="24" r="3" fill={stroke} />
            <circle cx="25" cy="24" r="2" fill={stroke} />
            <circle cx="31" cy="24" r="1.2" fill={stroke} />
          </>
        )}
        {glyph === 'oven-warm' && <path d="M15 31h18M19 25c0-3 2-4 2-6M25 25c0-3 2-4 2-6" />}
        {glyph === 'oven-light' && <path d="M20 26a6 6 0 1 1 8 0l-1 4h-6l-1-4zM21 33h6" />}
      </svg>
    );
  }
  if (glyph.startsWith('ac-') || glyph === 'freezer-safe') {
    if (glyph === 'ac-cool' || glyph === 'freezer-safe') {
      return (
        <svg {...common}>
          <path d="M24 8v32M10 16l28 16M38 16L10 32M20 11l4 4 4-4M20 37l4-4 4 4" />
        </svg>
      );
    }
    if (glyph === 'ac-heat' || glyph === 'pkg-sun') {
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="7" />
          <path d="M24 8v5M24 35v5M8 24h5M35 24h5M13 13l3.5 3.5M31.5 31.5L35 35M35 13l-3.5 3.5M16.5 31.5L13 35" />
        </svg>
      );
    }
    if (glyph === 'ac-dry') {
      return (
        <svg {...common}>
          <path d="M24 10c-6 9-10 14-10 20a10 10 0 0 0 20 0c0-6-4-11-10-20z" />
        </svg>
      );
    }
    if (glyph === 'ac-fan' || glyph === 'washer-spin') {
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="3" fill={stroke} />
          <path d="M24 21c-2-8 6-12 8-6s-6 6-8 6zM27 24c8-2 12 6 6 8s-6-6-6-8zM24 27c2 8-6 12-8 6s6-6 8-6zM21 24c-8 2-12-6-6-8s6 6 6 8z" />
        </svg>
      );
    }
    if (glyph === 'ac-sleep') {
      return (
        <svg {...common}>
          <path d="M31 29a11 11 0 1 1-12-18 9 9 0 0 0 12 18z" />
        </svg>
      );
    }
    if (glyph === 'ac-swing') {
      return (
        <svg {...common}>
          <path d="M12 15h24v6H12zM18 26l-4 10M24 26v11M30 26l4 10" />
        </svg>
      );
    }
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="13" />
        <text x="24" y="28" textAnchor="middle" fill={stroke} stroke="none" fontSize="13" fontWeight="700" fontFamily="monospace">A</text>
      </svg>
    );
  }
  if (glyph === 'washer-prewash' || glyph === 'washer-rinse') {
    return (
      <svg {...common}>
        <path d="M9 17l4 17h22l4-17M11 22c4-2 8 2 13 0s9 2 13 0" />
        <text x="24" y="31" textAnchor="middle" fill={stroke} stroke="none" fontSize="11" fontWeight="700" fontFamily="monospace">
          {glyph === 'washer-prewash' ? 'I' : '+'}
        </text>
      </svg>
    );
  }
  if (glyph === 'appliance-lock') {
    return (
      <svg {...common}>
        <rect x="13" y="22" width="22" height="16" rx="3" />
        <path d="M17 22v-5a7 7 0 0 1 14 0v5" />
        <circle cx="24" cy="30" r="2" fill={stroke} />
      </svg>
    );
  }

  // --- PLASTICS & RECYCLING (SPI 1-7) ---
  if (glyph.startsWith('plastic-') || glyph === 'recycle-mobius') {
    const num = glyph.startsWith('plastic-') ? glyph.replace('plastic-', '') : '';
    return (
      <svg {...common}>
        <path d="M24 9l15 26H9L24 9z" strokeDasharray="16 5" />
        {num && (
          <text x="24" y="31" textAnchor="middle" fill={stroke} stroke="none" fontSize="13" fontWeight="700" fontFamily="monospace">
            {num}
          </text>
        )}
      </svg>
    );
  }
  if (glyph === 'recycle-greendot') {
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="14" />
        <path d="M14 24c4-8 16-8 20 0-4 8-16 8-20 0z" />
      </svg>
    );
  }
  if (glyph === 'food-safe') {
    return (
      <svg {...common}>
        <path d="M14 11h10v8a5 5 0 0 1-10 0v-8zM19 24v13M15 37h8" />
        <path d="M31 11v9M34 11v9M37 11v9M31 20h6M34 20v17" />
      </svg>
    );
  }
  if (glyph === 'microwave-safe') {
    return (
      <svg {...common}>
        <rect x="9" y="13" width="30" height="22" rx="3" />
        <path d="M14 20c3-2 6 2 9 0s6 2 9 0M14 26c3-2 6 2 9 0s6 2 9 0" />
      </svg>
    );
  }
  if (glyph === 'dishwasher-safe') {
    return (
      <svg {...common}>
        <rect x="9" y="10" width="30" height="28" rx="3" />
        <path d="M16 16l2 4M24 15v5M32 16l-2 4" />
        <circle cx="20" cy="29" r="5" />
        <path d="M29 24h5v10h-5z" />
      </svg>
    );
  }
  if (glyph === 'recycle-glass') {
    return (
      <svg {...common}>
        <path d="M20 11h8v5l4 6v14H16V22l4-6v-5z" />
      </svg>
    );
  }

  // --- PACKAGING & COSMETICS (ISO 780 / PAO) ---
  if (glyph === 'pkg-pao') {
    return (
      <svg {...common}>
        <path d="M12 20h24v15a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3V20zM12 20l22-8" />
        <text x="24" y="33" textAnchor="middle" fill={stroke} stroke="none" fontSize="10" fontWeight="700" fontFamily="monospace">12M</text>
      </svg>
    );
  }
  if (glyph === 'pkg-hourglass') {
    return (
      <svg {...common}>
        <path d="M14 10h20M14 38h20M16 10c0 8 8 11 8 14s-8 6-8 14M32 10c0 8-8 11-8 14s8 6 8 14" />
      </svg>
    );
  }
  if (glyph === 'pkg-book') {
    return (
      <svg {...common}>
        <path d="M24 14c-4-3-10-3-14 0v21c4-3 10-3 14 0M24 14c4-3 10-3 14 0v21c-4-3-10-3-14 0M24 14v21" />
      </svg>
    );
  }
  if (glyph === 'pkg-ce') {
    return (
      <svg {...common}>
        <path d="M21 15a9 9 0 1 0 0 18M37 15a9 9 0 1 0 0 18M28 24h7" strokeWidth="3.2" />
      </svg>
    );
  }
  if (glyph === 'pkg-weee') {
    return (
      <svg {...common}>
        <path d="M16 16h16l-2 18H18l-2-18zM14 16h20M12 12l24 24M36 12L12 36" />
      </svg>
    );
  }
  if (glyph === 'pkg-fragile') {
    return (
      <svg {...common}>
        <path d="M16 10h16v9a8 8 0 0 1-16 0v-9zM24 27v11M18 38h12M23 11l-2 5 3 2-2 4" />
      </svg>
    );
  }
  if (glyph === 'pkg-up') {
    return (
      <svg {...common}>
        <path d="M17 31V13l-4 5M17 13l4 5M31 31V13l-4 5M31 13l4 5M11 37h26" />
      </svg>
    );
  }
  if (glyph === 'pkg-rain') {
    return (
      <svg {...common}>
        <path d="M10 25a14 14 0 0 1 28 0H10zM24 25v11a3 3 0 0 1-6 0M16 10v3M24 8v3M32 10v3" />
      </svg>
    );
  }
  if (glyph === 'pkg-nocutter') {
    return (
      <svg {...common}>
        <path d="M14 32l18-18 4 4-18 18-5 1 1-5zM10 10l28 28" />
      </svg>
    );
  }
  if (glyph === 'pkg-stack') {
    return (
      <svg {...common}>
        <rect x="13" y="25" width="22" height="12" rx="1" />
        <rect x="15" y="12" width="18" height="10" rx="1" />
      </svg>
    );
  }
  if (glyph === 'pkg-fsc') {
    return (
      <svg {...common}>
        <path d="M24 10l-9 14h5l-6 9h20l-6-9h5L24 10zM24 33v6" />
      </svg>
    );
  }

  // --- SAFETY SIGNS (ISO 7010) ---
  if (glyph === 'iso-electric') {
    return (
      <svg {...common}>
        <path d="M24 8L41 38H7L24 8z" />
        <path d="M25 18l-5 9h5l-2 7 7-10h-5l2-6z" fill={stroke} stroke="none" />
      </svg>
    );
  }
  if (glyph === 'iso-flammable') {
    return (
      <svg {...common}>
        <path d="M24 8L41 38H7L24 8z" />
        <path d="M24 21c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10z" />
      </svg>
    );
  }
  if (glyph === 'iso-toxic') {
    return (
      <svg {...common}>
        <path d="M24 8L41 38H7L24 8z" />
        <circle cx="24" cy="27" r="4.5" />
        <path d="M18 35l12-4M18 31l12 4" />
      </svg>
    );
  }
  if (glyph === 'iso-corrosive' || glyph === 'iso-biohazard' || glyph === 'iso-radiation' || glyph === 'iso-slippery') {
    return (
      <svg {...common}>
        <path d="M24 8L41 38H7L24 8z" />
        {glyph === 'iso-radiation' && (
          <>
            <circle cx="24" cy="28" r="2.2" fill={stroke} />
            <path d="M24 24v-4M20 30l-3 2M28 30l3 2" strokeWidth="3.5" />
          </>
        )}
        {glyph === 'iso-biohazard' && (
          <>
            <circle cx="24" cy="24" r="3" />
            <circle cx="20.5" cy="30" r="3" />
            <circle cx="27.5" cy="30" r="3" />
          </>
        )}
        {glyph === 'iso-corrosive' && <path d="M18 24l4 4M28 24l-4 4M16 33h16" />}
        {glyph === 'iso-slippery' && <path d="M25 22a2 2 0 1 0 0 .1M24 25l-4 7M24 25l5 3M16 34h16" />}
      </svg>
    );
  }
  if (glyph === 'iso-nosmoking' || glyph === 'iso-noentry') {
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="14" />
        <path d="M14 14l20 20" strokeWidth="3" />
        {glyph === 'iso-nosmoking' && <path d="M15 26h14" strokeWidth="3" />}
        {glyph === 'iso-noentry' && <path d="M16 24h16" strokeWidth="4" />}
      </svg>
    );
  }
  if (glyph === 'iso-exit' || glyph === 'iso-extinguisher' || glyph === 'iso-assembly') {
    return (
      <svg {...common}>
        <rect x="9" y="9" width="30" height="30" rx="3" />
        {glyph === 'iso-exit' && <path d="M17 31l4-8 5 3 4-5M22 18a2 2 0 1 0 0 .1M32 14v20" />}
        {glyph === 'iso-extinguisher' && <path d="M20 20h8v14h-8zM24 20v-5h6M16 17l4-2" />}
        {glyph === 'iso-assembly' && <path d="M13 13l5 5M35 13l-5 5M13 35l5-5M35 35l-5-5M24 21v7M20 24h8" />}
      </svg>
    );
  }
  if (glyph === 'iso-helmet') {
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="14" />
        <path d="M15 27a9 9 0 0 1 18 0H15zM13 27h22" />
      </svg>
    );
  }

  // Fallback geometric mark
  return (
    <svg {...common}>
      <rect x="10" y="10" width="28" height="28" rx="4" />
      <circle cx="24" cy="24" r="5" />
    </svg>
  );
}

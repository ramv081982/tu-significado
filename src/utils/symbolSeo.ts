import type { OfficialSymbol, SymbolCategoryId } from '../data/types';

const BRAND_SUFFIX = ' | TuSignificado';
const MAX_TITLE_LEN = 65;
const MIN_DESC_LEN = 115;
const MAX_DESC_LEN = 158;

function appendBrandIfFits(base: string): string {
  const withBrand = `${base}${BRAND_SUFFIX}`;
  return withBrand.length <= MAX_TITLE_LEN ? withBrand : base;
}

function cleanSpaces(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

function ensurePeriod(text: string): string {
  const clean = cleanSpaces(text);
  if (!clean) return '';
  return /[.!?]$/.test(clean) ? clean : `${clean}.`;
}

const DANGLING_WORDS = new Set([
  'a', 'al', 'ante', 'bajo', 'como', 'con', 'contra', 'de', 'del', 'e', 'el', 'en',
  'entre', 'hacia', 'hasta', 'la', 'las', 'lo', 'los', 'ni', 'o', 'para', 'pero',
  'por', 'que', 'se', 'si', 'sin', 'sobre', 'su', 'sus', 'u', 'un', 'una', 'unos',
  'unas', 'y',
]);

function truncateAtWord(text: string, maxLen: number): string {
  const clean = cleanSpaces(text);
  if (clean.length <= maxLen) return ensurePeriod(clean);
  const sliced = clean.slice(0, Math.max(1, maxLen - 1));
  const lastSpace = sliced.lastIndexOf(' ');
  let cut = (lastSpace > 24 ? sliced.slice(0, lastSpace) : sliced).replace(/[,;:\s.(]+$/, '');

  if (cut.lastIndexOf('(') > cut.lastIndexOf(')')) {
    const beforeOpen = cut.slice(0, cut.lastIndexOf('(')).trim();
    if (beforeOpen.length > 24) {
      cut = beforeOpen;
    }
  }

  // Avoid dangling Spanish prepositions, conjunctions, or articles at the cut point
  const words = cut.split(' ');
  while (words.length > 4) {
    const tail = words[words.length - 1].toLowerCase().replace(/[,;:.()]+$/g, '');
    if (DANGLING_WORDS.has(tail)) {
      words.pop();
    } else {
      break;
    }
  }
  cut = words.join(' ').replace(/[,;:\s.(]+$/, '');
  return `${cut}.`;
}

function formatStandardPhrase(standard: string): string {
  const clean = cleanSpaces(standard);
  if (/^(norma|normativa|est[áa]ndar|reglamento|directiva)\b/i.test(clean)) {
    return clean;
  }
  return `Norma ${clean}`;
}

export function buildSymbolTitle(symbol: OfficialSymbol): string {
  const short = cleanSpaces(symbol.shortName);
  let base: string;

  switch (symbol.category) {
    case 'tablero-auto': {
      if (/^(luz|luces|testigo)\b/i.test(short)) {
        base = `${short} en el Tablero: Qué Significa`;
      } else if (/^check engine$/i.test(short)) {
        base = `Luz ${short} en el Tablero: Qué Significa`;
      } else {
        base = `Luz de ${short} en el Tablero: Qué Significa`;
      }
      if (base.length > MAX_TITLE_LEN) {
        base = `${short} en Tablero: Qué Significa`;
      }
      return appendBrandIfFits(base);
    }

    case 'etiquetas-ropa': {
      const prefix = /^s[ií]mbolo\b/i.test(short) ? short : `Símbolo ${short}`;
      base = `${prefix} en Ropa: Qué Significa`;
      if (base.length > MAX_TITLE_LEN) {
        base = `${prefix} (Ropa): Qué Significa`;
      }
      return appendBrandIfFits(base);
    }

    case 'plasticos-reciclaje': {
      if (symbol.slug.startsWith('plastico-')) {
        const label = /^pl[áa]stico\b/i.test(short) ? short : `Plástico ${short}`;
        const micro = `${label}: Significado y Si Sirve en Microondas`;
        if (micro.length <= MAX_TITLE_LEN) {
          return micro;
        }
        return appendBrandIfFits(`${label}: Significado y Uso Seguro`);
      }
      if (symbol.slug === 'copa-y-tenedor-apto-alimentos') {
        return appendBrandIfFits('Símbolo Copa y Tenedor (Apto Alimentos): Qué Significa');
      }
      const prefix = /^s[ií]mbolo\b/i.test(short) ? short : `Símbolo ${short}`;
      base = `${prefix} en Envases: Qué Significa`;
      return appendBrandIfFits(base);
    }

    case 'electrodomesticos': {
      const prefix = /^s[ií]mbolo\b/i.test(short) ? short : `Símbolo ${short}`;
      if (symbol.slug.startsWith('horno-')) {
        base = `${prefix} en Horno: Qué Significa`;
      } else if (symbol.slug.startsWith('aire-')) {
        base = `${prefix} en Aire Acondicionado: Qué Significa`;
      } else if (symbol.slug.startsWith('lavadora-')) {
        base = `${prefix} en Lavadora: Qué Significa`;
      } else {
        base = `${prefix} en Horno y Lavadora: Qué Significa`;
      }
      if (base.length > MAX_TITLE_LEN) {
        base = `${prefix}: Qué Significa en Horno/Aire`;
      }
      return appendBrandIfFits(base);
    }

    case 'empaques-cosmeticos':
    case 'seguridad-iso':
    default: {
      const prefix = /^s[ií]mbolo\b/i.test(short) ? short : `Símbolo ${short}`;
      base = `${prefix}: Qué Significa y Cómo Actuar`;
      if (base.length > MAX_TITLE_LEN) {
        base = `${prefix}: Qué Significa`;
      }
      return appendBrandIfFits(base);
    }
  }
}

export function buildSymbolDescription(symbol: OfficialSymbol): string {
  const summary = ensurePeriod(symbol.summary);
  const stdPhrase = formatStandardPhrase(symbol.standard);

  const verdictLong =
    symbol.urgency === 'critico' && symbol.category === 'tablero-auto'
      ? 'Qué hacer: cuándo detener el motor y qué evitar.'
      : symbol.urgency === 'critico'
        ? 'Qué hacer de inmediato, causas y qué evitar.'
        : symbol.urgency === 'precaucion'
          ? 'Qué hacer, causas frecuentes y precauciones.'
          : 'Qué hacer, cuándo usarlo y qué evitar.';

  const verdictShort = 'Qué hacer y qué evitar.';

  const candidateLong = `${summary} ${stdPhrase}. ${verdictLong}`;
  if (candidateLong.length >= MIN_DESC_LEN && candidateLong.length <= MAX_DESC_LEN) {
    return candidateLong;
  }

  if (candidateLong.length < MIN_DESC_LEN) {
    const verdictExtended =
      symbol.category === 'tablero-auto'
        ? 'Qué hacer, cuándo actuar o apagar esta luz y qué evitar.'
        : symbol.category === 'etiquetas-ropa'
          ? 'Qué hacer al lavar o secar esta prenda, cuidados y qué evitar.'
          : 'Qué hacer, cuándo aplicarlo, causas frecuentes y qué evitar.';
    const extended = `${summary} ${stdPhrase}. ${verdictExtended}`;
    if (extended.length >= MIN_DESC_LEN && extended.length <= MAX_DESC_LEN) {
      return extended;
    }
    const fallback = `${summary} ${stdPhrase}. ${verdictLong} Consulta causas y ficha técnica.`;
    return fallback.length <= MAX_DESC_LEN ? fallback : truncateAtWord(fallback, MAX_DESC_LEN);
  }

  const candidateMedium = `${summary} ${stdPhrase}. ${verdictShort}`;
  if (candidateMedium.length >= MIN_DESC_LEN && candidateMedium.length <= MAX_DESC_LEN) {
    return candidateMedium;
  }

  const tail = ` ${stdPhrase}. ${verdictShort}`;
  const summaryBudget = MAX_DESC_LEN - tail.length;
  const trimmedSummary = truncateAtWord(summary, summaryBudget);
  const composed = `${trimmedSummary}${tail}`;
  if (composed.length >= MIN_DESC_LEN && composed.length <= MAX_DESC_LEN) {
    return composed;
  }

  const compactTail = ` (${symbol.standard}). ${verdictShort}`;
  const compactSummary = truncateAtWord(summary, MAX_DESC_LEN - compactTail.length);
  return `${compactSummary}${compactTail}`;
}

export interface FunnelLink {
  href: string;
  label: string;
  variant: 'primary' | 'outline';
}

export interface ContextualFunnel {
  badge: string;
  heading: string;
  body: string;
  links: FunnelLink[];
}

export function getSymbolFunnel(symbol: OfficialSymbol): ContextualFunnel {
  const showUrgencias =
    symbol.category === 'tablero-auto' &&
    (symbol.color === 'rojo' || symbol.urgency === 'critico' || symbol.urgency === 'precaucion');

  return getCategoryFunnel(symbol.category, showUrgencias);
}

export function getCategoryFunnel(category: SymbolCategoryId, includeUrgencias = true): ContextualFunnel {
  switch (category) {
    case 'tablero-auto': {
      const links: FunnelLink[] = [
        {
          href: '/simuladores/',
          label: 'Practicar en el Simulador de Tablero de Auto →',
          variant: 'primary',
        },
      ];
      if (includeUrgencias) {
        links.push({
          href: '/urgencias-tablero/',
          label: 'Guía de luces rojas críticas',
          variant: 'outline',
        });
      }
      links.push(
        {
          href: '/guias/puedo-manejar-con-check-engine-o-abs/',
          label: 'Guía: Check Engine y ABS',
          variant: 'outline',
        },
        {
          href: '/decodificador/',
          label: 'Filtrar por color en Decodificador',
          variant: 'outline',
        }
      );
      return {
        badge: 'Herramientas interactivas · ISO 2575',
        heading: 'Comprueba luces reales en el Simulador de Tablero',
        body: 'Enciende testigos en el panel oscuro, repasa su nivel de urgencia y practica con el quiz interactivo de 10 luces sin salir del navegador.',
        links,
      };
    }

    case 'etiquetas-ropa':
      return {
        badge: 'Herramienta interactiva · ISO 3758',
        heading: 'Combina los íconos de tu prenda en el Simulador de Lavado',
        body: 'Arma tu etiqueta completa (lavado, lejía, secadora y plancha) para obtener la receta segura antes de lavar y evitar encogimientos.',
        links: [
          {
            href: '/simuladores/',
            label: 'Armar tu etiqueta en el Simulador de Lavado →',
            variant: 'primary',
          },
          {
            href: '/guias/como-leer-etiquetas-de-lavado-sin-danar-ropa/',
            label: 'Guía: Leer etiquetas ISO 3758',
            variant: 'outline',
          },
          {
            href: '/decodificador/',
            label: 'Abrir Decodificador Visual',
            variant: 'outline',
          },
        ],
      };

    case 'plasticos-reciclaje':
      return {
        badge: 'Herramienta interactiva · RIC / SPI 1-7',
        heading: 'Compara los plásticos 1 al 7 en el Simulador interactivo',
        body: 'Verifica al instante si un envase resiste el microondas, es seguro para contacto alimentario y cómo reciclarlo según su número.',
        links: [
          {
            href: '/simuladores/',
            label: 'Comprobar plásticos 1-7 en el Simulador →',
            variant: 'primary',
          },
          {
            href: '/guias/plasticos-seguros-para-microondas/',
            label: 'Guía: Plásticos seguros en microondas',
            variant: 'outline',
          },
          {
            href: '/decodificador/',
            label: 'Abrir Decodificador Visual',
            variant: 'outline',
          },
        ],
      };

    case 'electrodomesticos':
      return {
        badge: 'Simuladores interactivos · IEC 60417',
        heading: 'Prueba los modos del horno y del aire acondicionado',
        body: 'Usa el selector interactivo de funciones de horno y el control remoto de aire acondicionado para elegir el programa adecuado y ahorrar energía.',
        links: [
          {
            href: '/simuladores/',
            label: 'Abrir Simulador de Horno y Aire →',
            variant: 'primary',
          },
          {
            href: '/decodificador/',
            label: 'Identificar otro ícono en el Decodificador',
            variant: 'outline',
          },
        ],
      };

    case 'empaques-cosmeticos':
      return {
        badge: 'Herramientas visuales · ISO 780 y PAO',
        heading: 'Identifica otros símbolos en cajas, envases y cosméticos',
        body: 'Filtra por forma y color en el Decodificador Visual o practica con nuestros 4 simuladores interactivos de normas internacionales.',
        links: [
          {
            href: '/decodificador/',
            label: 'Filtrar en el Decodificador Visual →',
            variant: 'primary',
          },
          {
            href: '/simuladores/',
            label: 'Abrir los 4 Simuladores Visuales',
            variant: 'outline',
          },
        ],
      };

    case 'seguridad-iso':
    default:
      return {
        badge: 'Herramientas visuales · ISO 7010',
        heading: 'Reconoce señales de seguridad por color y forma',
        body: 'Filtra triángulos de advertencia, círculos de prohibición y rutas verdes en el Decodificador Visual o practica con los 4 simuladores interactivos.',
        links: [
          {
            href: '/decodificador/',
            label: 'Filtrar en el Decodificador Visual →',
            variant: 'primary',
          },
          {
            href: '/simuladores/',
            label: 'Abrir los 4 Simuladores Visuales',
            variant: 'outline',
          },
        ],
      };
  }
}

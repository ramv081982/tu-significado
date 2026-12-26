import type { SymbolCategoryMeta } from './types';

export const SYMBOL_CATEGORIES: SymbolCategoryMeta[] = [
  {
    id: 'tablero-auto',
    name: 'Tablero del Auto',
    shortName: 'Tablero Auto',
    standard: 'ISO 2575',
    description: 'Luces y testigos luminosos del salpicadero automotriz clasificados por color y urgencia mecánica.',
    darkSurface: true,
  },
  {
    id: 'etiquetas-ropa',
    name: 'Etiquetas de Ropa y Lavado',
    shortName: 'Ropa y Lavado',
    standard: 'ISO 3758 · GINETEX',
    description: 'Símbolos internacionales de lavado, blanqueado, secadora, planchado y tintorería textil.',
    darkSurface: false,
  },
  {
    id: 'electrodomesticos',
    name: 'Horno, Lavadora y Aire Acondicionado',
    shortName: 'Electrodomésticos',
    standard: 'IEC 60417',
    description: 'Íconos de modos de cocción en hornos, programas de lavadora y control remoto de aire acondicionado.',
    darkSurface: false,
  },
  {
    id: 'plasticos-reciclaje',
    name: 'Plásticos, Reciclaje y Envases',
    shortName: 'Plásticos 1-7',
    standard: 'RIC / SPI · ISO 1043',
    description: 'Códigos de resinas plásticas del 1 al 7, reciclabilidad y aptitud para microondas, congelador o alimentos.',
    darkSurface: false,
  },
  {
    id: 'empaques-cosmeticos',
    name: 'Cosméticos, Envíos y Empaques',
    shortName: 'Cosméticos y Envíos',
    standard: 'ISO 780 · UE 1223/2009',
    description: 'Símbolos de caducidad tras apertura (PAO), manipulación de cajas de envío y certificaciones de producto.',
    darkSurface: false,
  },
  {
    id: 'seguridad-iso',
    name: 'Seguridad y Señalización',
    shortName: 'Seguridad ISO',
    standard: 'ISO 7010 · SGA',
    description: 'Señales normalizadas de advertencia, prohibición, obligación, emergencia y sustancias peligrosas.',
    darkSurface: false,
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  SYMBOL_CATEGORIES.map((c) => [c.id, c])
) as Record<SymbolCategoryMeta['id'], SymbolCategoryMeta>;

export const COLOR_LABELS: Record<string, string> = {
  rojo: 'Rojo (Peligro / Prohibición)',
  ambar: 'Ámbar / Amarillo (Precaución)',
  verde: 'Verde (Activo / Seguro)',
  azul: 'Azul (Info / Obligación)',
  negro: 'Negro / Tinta (Etiqueta)',
};

export const SHAPE_LABELS: Record<string, string> = {
  silueta: 'Ícono / Silueta',
  triangulo: 'Triángulo',
  circulo: 'Círculo',
  cuadrado: 'Cuadrado',
  cubeta: 'Cubeta / Lavado',
  plancha: 'Plancha',
};

export const URGENCY_LABELS: Record<string, string> = {
  critico: 'Atención inmediata',
  precaucion: 'Revisar pronto',
  informativo: 'Informativo / Uso',
};

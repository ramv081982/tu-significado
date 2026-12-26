export type SymbolCategoryId =
  | 'tablero-auto'
  | 'etiquetas-ropa'
  | 'electrodomesticos'
  | 'plasticos-reciclaje'
  | 'empaques-cosmeticos'
  | 'seguridad-iso';

export type SymbolColor = 'rojo' | 'ambar' | 'verde' | 'azul' | 'negro';

export type SymbolShape =
  | 'silueta'
  | 'triangulo'
  | 'circulo'
  | 'cuadrado'
  | 'cubeta'
  | 'plancha';

export type SymbolUrgency = 'critico' | 'precaucion' | 'informativo';

export interface OfficialSymbol {
  slug: string;
  name: string;
  shortName: string;
  aliases: string[];
  category: SymbolCategoryId;
  standard: string;
  color: SymbolColor;
  shape: SymbolShape;
  urgency: SymbolUrgency;
  glyph: string;
  summary: string;
  meaning: string;
  immediateAction: string;
  commonCauses: string[];
  doNot: string;
  relatedSlugs: string[];
}

export interface SymbolCategoryMeta {
  id: SymbolCategoryId;
  name: string;
  shortName: string;
  standard: string;
  description: string;
  darkSurface: boolean;
}

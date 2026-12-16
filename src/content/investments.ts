/**
 * Datos de la ficha de inversión. La fuente es el documento del Drive de cada promoción; las
 * cifras no confirmadas se guardan como `pending` y nunca se rellenan con valores plausibles.
 */
export type InvestmentStatus = 'confirmed' | 'derived' | 'estimated' | 'pending';
export type InvestmentCurrency = 'USD' | 'EUR' | 'ARS';

export interface InvestmentFigure {
  value: number | null;
  currency: InvestmentCurrency | null;
  status: InvestmentStatus;
  note: string;
}

export interface InvestmentUnitType {
  bedrooms: number;
  units: number;
  surfaceM2: number | null;
  listPrice: number;
  annualRentPct: number;
  rentStatus: InvestmentStatus;
  priceStatus: InvestmentStatus;
}

export interface InvestmentStage {
  name: string;
  units: string;
  status: string;
}

export interface InvestmentDocument {
  name: string;
  availability: 'public' | 'private-session' | 'internal';
}

export interface InvestmentDetail {
  slug: string;
  displayName: string;
  source: string;
  asOf: string;
  totalProjectInvestment: InvestmentFigure;
  offerTotal: InvestmentFigure;
  pendingCapital: InvestmentFigure;
  minimumTicket: InvestmentFigure;
  unitTypes: readonly InvestmentUnitType[];
  stages: readonly InvestmentStage[];
  documents: readonly InvestmentDocument[];
  disclaimer: string;
}

/**
 * El detalle económico queda tras un flag propio: la cartera puede estar visible y Añelo
 * abierta sin publicar todavía la ficha de inversión. Se activa solo con luz verde.
 */
export const INVESTMENT_DETAILS_ENABLED = false as boolean;

export const INVESTMENTS_BY_SLUG: Readonly<Record<string, InvestmentDetail>> = {
  anelo: {
    slug: 'anelo',
    displayName: 'ÁLAMOS',
    source: 'Propuesta para Inversor',
    asOf: '04/12/2026',
    totalProjectInvestment: {
      value: null,
      currency: 'USD',
      status: 'pending',
      note: 'No consta en la propuesta disponible.',
    },
    offerTotal: {
      value: 1125000,
      currency: 'USD',
      status: 'derived',
      note: 'Suma de precios de lista de las 9 unidades ofrecidas; no incluye gastos ni impuestos.',
    },
    pendingCapital: {
      value: null,
      currency: 'USD',
      status: 'pending',
      note: 'No consta en la propuesta disponible.',
    },
    minimumTicket: {
      value: 115000,
      currency: 'USD',
      status: 'confirmed',
      note: 'Unidad de 1 dormitorio; la unidad de 2 dormitorios: USD 160.000.',
    },
    unitTypes: [
      {
        bedrooms: 1,
        units: 7,
        surfaceM2: 50,
        listPrice: 115000,
        annualRentPct: 10,
        priceStatus: 'confirmed',
        rentStatus: 'estimated',
      },
      {
        bedrooms: 2,
        units: 2,
        surfaceM2: 50,
        listPrice: 160000,
        annualRentPct: 12,
        priceStatus: 'confirmed',
        rentStatus: 'estimated',
      },
    ],
    stages: [
      {
        name: 'Etapa 1',
        units: '60 unidades de 2 dormitorios · Hotel de 80 habitaciones',
        status: 'Unidades finalizadas; hotel próximamente',
      },
      {
        name: 'Etapa 2',
        units: '52 unidades de 2 dormitorios y 2 de 1 dormitorio · Oficinas y locales',
        status: 'Unidades finalizadas; oficinas y locales próximamente',
      },
      {
        name: 'Etapa 3',
        units: '22 unidades de 1 dormitorio y 29 de 2 dormitorios · Club Álamos',
        status: 'Unidades finalizadas; club en construcción',
      },
    ],
    documents: [
      { name: 'Propuesta para Inversor · 04/12/2026', availability: 'private-session' },
      { name: 'Planos Etapa 3 · 1 y 2 dormitorios', availability: 'private-session' },
      { name: 'Marco legal y técnico', availability: 'internal' },
    ],
    disclaimer:
      'La renta estimada es una expectativa de la propuesta y no está garantizada. Toda inversión conlleva riesgo, incluida la pérdida del capital. Esta información no constituye asesoramiento de inversión.',
  },
};

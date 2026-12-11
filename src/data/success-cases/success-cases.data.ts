import type {
  SuccessCase,
  SuccessCasesStats,
} from '@/interfaces/success-case.interfaces';

/** Formatea un valor numérico en pesos colombianos (COP) con separador de miles por punto. */
export function formatCOP(amount: number): string {
  if (!Number.isFinite(amount)) {
    return '$ 0';
  }
  const rounded = Math.round(amount);
  if (rounded === 0) {
    return '$ 0';
  }
  const sign = rounded < 0 ? '-' : '';
  const digits = Math.abs(rounded)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${sign}$ ${digits}`;
}

/** Formatea un valor numérico en dólares estadounidenses (USD). */
export function formatUSD(amount: number): string {
  if (!Number.isFinite(amount) || amount === 0) {
    return '$ 0 USD';
  }
  const sign = amount < 0 ? '-' : '';
  const abs = Math.abs(amount);
  const hasDecimals = Math.abs(abs - Math.round(abs)) > 1e-9;
  const fixed = hasDecimals ? Number(abs.toFixed(2)).toString() : Math.round(abs).toString();
  const [intPart, decPart] = fixed.split('.');
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${sign}$ ${decPart ? `${formattedInt}.${decPart}` : formattedInt} USD`;
}

export const successCases: SuccessCase[] = [
  {
    slug: 'omgo-315m',
    clientName: 'OMGO',
    amount: 315894663,
    currency: 'COP',
    amountFormatted: formatCOP(315894663),
    dateLabel: 'Diciembre 2026',
    managementType: 'Gestión de cartera empresarial',
    summary:
      'Operación de cobro y recuperación de cartera gestionada por Grupo Coactiva S.A.S.',
    featured: true,
    previewImage: '/imgs/casos-de-exito/omgo-315m.webp',
    pdfUrl: '/docs/casos-de-exito/omgo-315m.pdf',
  },
  {
    slug: 'match-cargo-151m',
    clientName: 'MATCH CARGO S.A.S.',
    amount: 151638593,
    currency: 'COP',
    amountFormatted: formatCOP(151638593),
    dateLabel: 'Septiembre 2026',
    managementType: 'Gestión de cartera empresarial',
    summary:
      'Operación de cobro y recuperación de cartera gestionada por Grupo Coactiva S.A.S.',
    featured: true,
    previewImage: '/imgs/casos-de-exito/match-cargo-151m.webp',
    pdfUrl: '/docs/casos-de-exito/match-cargo-151m.pdf',
  },
  {
    slug: 'loads-finance-95k-usd',
    clientName: 'LOADS FINANCE SPA',
    amount: 95450.3,
    currency: 'USD',
    amountFormatted: formatUSD(95450.3),
    dateLabel: 'Noviembre 2026',
    managementType: 'Cartera internacional (USD)',
    summary:
      'Operación financiera de cobro y recuperación de cartera en dólares gestionada por Grupo Coactiva S.A.S.',
    featured: true,
    previewImage: '/imgs/casos-de-exito/loads-finance-95k-usd.webp',
    pdfUrl: '/docs/casos-de-exito/loads-finance-95k-usd.pdf',
  },
  {
    slug: 'bs-logistics-123m',
    clientName: 'BUSINESS & SUPPLIES LOGISTICS S.A.S.',
    amount: 123310250,
    currency: 'COP',
    amountFormatted: formatCOP(123310250),
    dateLabel: 'Agosto 2026',
    managementType: 'Gestión de cartera empresarial',
    summary:
      'Operación de cobro y recuperación de cartera gestionada por Grupo Coactiva S.A.S.',
    featured: false,
    previewImage: '/imgs/casos-de-exito/bs-logistics-123m.webp',
    pdfUrl: '/docs/casos-de-exito/bs-logistics-123m.pdf',
  },
  {
    slug: 'box-laboratorio-89m',
    clientName: 'BOX LABORATORIO DE MODA S.A.S.',
    amount: 89068327,
    currency: 'COP',
    amountFormatted: formatCOP(89068327),
    dateLabel: 'Agosto 2026',
    managementType: 'Gestión de cartera empresarial',
    summary:
      'Operación de cobro y recuperación de cartera gestionada por Grupo Coactiva S.A.S.',
    featured: false,
    previewImage: '/imgs/casos-de-exito/box-laboratorio-89m.webp',
    pdfUrl: '/docs/casos-de-exito/box-laboratorio-89m.pdf',
  },
  {
    slug: 'spotlight-luces-79m',
    clientName: 'SPOTLIGHT LUCES Y SONIDOS S.A.S.',
    amount: 79458065,
    currency: 'COP',
    amountFormatted: formatCOP(79458065),
    dateLabel: 'Mayo 2026',
    managementType: 'Gestión de cartera empresarial',
    summary:
      'Operación de cobro y recuperación de cartera gestionada por Grupo Coactiva S.A.S.',
    featured: false,
    previewImage: '/imgs/casos-de-exito/spotlight-luces-79m.webp',
    pdfUrl: '/docs/casos-de-exito/spotlight-luces-79m.pdf',
  },
  {
    slug: 'servilogist-89m',
    clientName: 'SERVILOGIST S.A.S.',
    amount: 89973945,
    currency: 'COP',
    amountFormatted: formatCOP(89973945),
    dateLabel: 'Junio 2026',
    managementType: 'Gestión de cartera empresarial',
    summary:
      'Operación de cobro y recuperación de cartera gestionada por Grupo Coactiva S.A.S.',
    featured: false,
    previewImage: '/imgs/casos-de-exito/servilogist-89m.webp',
    pdfUrl: '/docs/casos-de-exito/servilogist-89m.pdf',
  },
  {
    slug: 'gomez-botero-63m',
    clientName: 'COMERCIALIZADORA GÓMEZ BOTERO S.A.S.',
    amount: 63248500,
    currency: 'COP',
    amountFormatted: formatCOP(63248500),
    dateLabel: 'Agosto 2026',
    managementType: 'Gestión de cartera empresarial',
    summary:
      'Operación de cobro y recuperación de cartera gestionada por Grupo Coactiva S.A.S.',
    featured: false,
    previewImage: '/imgs/casos-de-exito/gomez-botero-63m.webp',
    pdfUrl: '/docs/casos-de-exito/gomez-botero-63m.pdf',
  },
  {
    slug: 'joaquin-arenas-62m',
    clientName: 'Cliente Particular',
    amount: 62509050,
    currency: 'COP',
    amountFormatted: formatCOP(62509050),
    dateLabel: 'Diciembre 2026',
    managementType: 'Gestión de cartera',
    summary:
      'Operación de cobro y recuperación de cartera gestionada por Grupo Coactiva S.A.S.',
    featured: false,
    previewImage: '/imgs/casos-de-exito/joaquin-arenas-62m.webp',
    pdfUrl: '/docs/casos-de-exito/joaquin-arenas-62m.pdf',
  },
  {
    slug: 'union-andina-48m',
    clientName: 'UNIÓN ANDINA DE TRANSPORTES S.A.S.',
    amount: 48118700,
    currency: 'COP',
    amountFormatted: formatCOP(48118700),
    dateLabel: 'Noviembre 2025',
    managementType: 'Gestión de cartera empresarial',
    summary:
      'Operación de cobro y recuperación de cartera gestionada por Grupo Coactiva S.A.S.',
    featured: false,
    previewImage: '/imgs/casos-de-exito/union-andina-48m.webp',
    pdfUrl: '/docs/casos-de-exito/union-andina-48m.pdf',
  },
  {
    slug: 'plasticos-g1-37m',
    clientName: 'PLÁSTICOS G1 S.A.S.',
    amount: 37361674,
    currency: 'COP',
    amountFormatted: formatCOP(37361674),
    dateLabel: 'Agosto 2026',
    managementType: 'Gestión de cartera empresarial',
    summary:
      'Operación de cobro y recuperación de cartera gestionada por Grupo Coactiva S.A.S.',
    featured: false,
    previewImage: '/imgs/casos-de-exito/plasticos-g1-37m.webp',
    pdfUrl: '/docs/casos-de-exito/plasticos-g1-37m.pdf',
  },
  {
    slug: 'tubos-empaques-23m',
    clientName: 'TUBOS & EMPAQUES DE ANTIOQUIA S.A.S.',
    amount: 23903936,
    currency: 'COP',
    amountFormatted: formatCOP(23903936),
    dateLabel: 'Junio 2026',
    managementType: 'Gestión de cartera empresarial',
    summary:
      'Operación de cobro y recuperación de cartera gestionada por Grupo Coactiva S.A.S.',
    featured: false,
    previewImage: '/imgs/casos-de-exito/tubos-empaques-23m.webp',
    pdfUrl: '/docs/casos-de-exito/tubos-empaques-23m.pdf',
  },
];

/** Retorna los casos marcados como destacados, respetando el límite opcional. */
export function getFeaturedSuccessCases(limit?: number): SuccessCase[] {
  const featured = successCases.filter((item) => item.featured);
  if (limit === undefined) {
    return featured;
  }
  return featured.slice(0, Math.max(0, limit));
}

/** Calcula el conteo y el monto total recuperado por divisa para una lista de casos. */
export function getSuccessCasesStats(
  cases: SuccessCase[] = successCases,
): SuccessCasesStats {
  const totalAmount = cases
    .filter((item) => (item.currency ?? 'COP') === 'COP')
    .reduce((sum, item) => sum + item.amount, 0);
  const totalAmountUSD = cases
    .filter((item) => item.currency === 'USD')
    .reduce((sum, item) => sum + item.amount, 0);
  return {
    totalCases: cases.length,
    totalAmount,
    totalAmountFormatted: formatCOP(totalAmount),
    totalAmountUSD,
    totalAmountUSDFormatted: formatUSD(totalAmountUSD),
  };
}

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

export const successCases: SuccessCase[] = [
  {
    slug: 'omgo-315m',
    clientName: 'OMGO',
    amount: 315894663,
    amountFormatted: formatCOP(315894663),
    dateLabel: 'Diciembre 2026',
    managementType: 'Gestión de cartera empresarial',
    summary:
      'Operación de cobro y recuperación de cartera gestionada por Grupo Coactiva S.A.S.',
    featured: true,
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

/** Calcula el conteo y el monto total recuperado para una lista de casos. */
export function getSuccessCasesStats(
  cases: SuccessCase[] = successCases,
): SuccessCasesStats {
  const totalAmount = cases.reduce((sum, item) => sum + item.amount, 0);
  return {
    totalCases: cases.length,
    totalAmount,
    totalAmountFormatted: formatCOP(totalAmount),
  };
}

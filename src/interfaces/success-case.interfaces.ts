export type SuccessCaseCurrency = 'COP' | 'USD';

export interface SuccessCase {
  slug: string;
  clientName: string;
  amount: number;
  currency?: SuccessCaseCurrency;
  amountFormatted: string;
  dateLabel?: string;
  managementType?: string;
  summary?: string;
  featured: boolean;
  /** Ruta pública bajo /imgs/casos-de-exito/ (nunca /private/) */
  previewImage?: string;
  /** Ruta pública bajo /docs/casos-de-exito/ (nunca /private/) */
  pdfUrl?: string;
}

export interface SuccessCasesStats {
  totalCases: number;
  totalAmount: number;
  totalAmountFormatted: string;
  totalAmountUSD: number;
  totalAmountUSDFormatted: string;
}

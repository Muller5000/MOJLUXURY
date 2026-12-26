export type CurrencyCode = 'NGN' | 'USD' | 'GBP';

export interface CurrencyMeta {
  code: CurrencyCode;
  symbol: string;
  label: string;
  rateFromNgn: number;
}

export const CURRENCY_META: Record<CurrencyCode, CurrencyMeta> = {
  NGN: {
    code: 'NGN',
    symbol: '₦',
    label: 'NGN ₦',
    rateFromNgn: 1,
  },
  USD: {
    code: 'USD',
    symbol: '$',
    label: 'USD $',
    rateFromNgn: 1 / 1550,
  },
  GBP: {
    code: 'GBP',
    symbol: '£',
    label: 'GBP £',
    rateFromNgn: 1 / 1950,
  },
};

export function formatPrice(ngnAmount: number, currency: CurrencyCode = 'NGN'): string {
  const safeAmount = Number.isFinite(ngnAmount) ? ngnAmount : 0;
  const meta = CURRENCY_META[currency] || CURRENCY_META.NGN;

  if (currency === 'NGN') {
    return `${meta.symbol}${Math.round(safeAmount).toLocaleString('en-NG')}`;
  }

  const converted = safeAmount * meta.rateFromNgn;
  if (converted >= 100) {
    return `${meta.symbol}${Math.round(converted).toLocaleString('en-US')}`;
  }
  return `${meta.symbol}${converted.toFixed(2)}`;
}

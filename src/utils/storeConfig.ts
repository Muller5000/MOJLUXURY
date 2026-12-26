export const WHATSAPP_NUMBER = '2348084424520';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const SUPPORT_EMAIL = 'concierge@mojluxury.com';
export const INSTAGRAM_URL = 'https://instagram.com/mojluxury';
export const FREE_LAGOS_SHIPPING_THRESHOLD = 150000;

export type ShippingOptionId =
  | 'lagos_standard'
  | 'lagos_express'
  | 'interstate'
  | 'international'
  | 'pickup';

export interface ShippingOption {
  id: ShippingOptionId;
  label: string;
  eta: string;
  priceNgn: number;
  description: string;
  freeAboveThreshold?: boolean;
}

export const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: 'lagos_standard',
    label: 'Lagos Standard Delivery',
    eta: '1–2 business days',
    priceNgn: 3500,
    description: 'Doorstep courier delivery across Lagos Island & Mainland. Complimentary on orders ₦150,000+.',
    freeAboveThreshold: true,
  },
  {
    id: 'lagos_express',
    label: 'Lagos Same-Day Express',
    eta: 'Same day (orders before 12 PM)',
    priceNgn: 5000,
    description: 'Priority dispatch rider delivery within Lagos for in-stock ready-to-wear pieces.',
  },
  {
    id: 'interstate',
    label: 'Other Nigerian States',
    eta: '3–5 business days',
    priceNgn: 7500,
    description: 'Tracked interstate shipping nationwide via GIG Logistics and trusted partners.',
  },
  {
    id: 'international',
    label: 'Worldwide DHL Express',
    eta: '5–7 business days',
    priceNgn: 45000,
    description: 'Fully tracked express shipping to the UK, US, Canada, Europe, and worldwide.',
  },
  {
    id: 'pickup',
    label: 'Victoria Island Showroom Pick-Up',
    eta: 'Ready in 1–2 business days',
    priceNgn: 0,
    description: 'Complimentary pick-up and private fitting at Landmark Heritage Tower, Victoria Island.',
  },
];

export function calculateShippingFee(optionId: ShippingOptionId, subtotalNgn: number): number {
  const option = SHIPPING_OPTIONS.find((opt) => opt.id === optionId);
  if (!option) return 0;
  if (option.freeAboveThreshold && subtotalNgn >= FREE_LAGOS_SHIPPING_THRESHOLD) {
    return 0;
  }
  return option.priceNgn;
}

export interface StoreCategory {
  value: string;
  label: string;
}

export const STORE_CATEGORIES: StoreCategory[] = [
  { value: 'all', label: 'All Pieces' },
  { value: 'Essentials', label: 'Essentials' },
  { value: 'Evening', label: 'Evening & Occasion' },
  { value: 'Tailoring', label: 'Bespoke Tailoring' },
  { value: 'Denim', label: 'Modern Denim' },
];

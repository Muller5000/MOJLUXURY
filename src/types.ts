export interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  hoverImageUrl?: string;
  hoverVideoUrl?: string;
  category: string; // 'Essentials', 'Evening', 'Tailoring', 'Denim'
  badge?: string;
  badgeColor?: string;
  fabric?: string;
  occasion?: string;
  description?: string;
  garmentType?: 'top_dress' | 'bottom' | 'set' | 'outerwear';
  isPreOrder?: boolean;
  isBespoke?: boolean;
}

export interface CustomMeasurements {
  height: string;
  bust?: string;
  waist: string;
  hips: string;
  inseam?: string;
  sleeveLength?: string;
  hemLength?: string;
  notes?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string; // Standard sizing (e.g. "UK 10")
  bespokeMeasurements?: CustomMeasurements;
}

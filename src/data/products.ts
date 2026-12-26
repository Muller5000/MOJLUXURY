import { Product } from '../types';

import ess1 from '../assets/essentials_1.jpg';
import ess1back from '../assets/essentials_1_back.jpg';
import ess2 from '../assets/essentials_2.jpg';
import ess2back from '../assets/essentials_2_back.jpg';
import ess3 from '../assets/essentials_3.jpg';
import ess3back from '../assets/essentials_3_back.jpg';
import denim1 from '../assets/hero_carousel_4.jpg';
import denim1back from '../assets/denim1_back.jpg';
import denim2 from '../assets/hero_carousel_5.jpg';
import denim2back from '../assets/denim2_back.jpg';
import eve1 from '../assets/hero_carousel_6.jpg';
import eve1back from '../assets/eve1_back.jpg';
import eve2 from '../assets/hero_carousel_7.jpg';
import eve2back from '../assets/eve2_back.jpg';
import eve3 from '../assets/hero_carousel_8.jpg';
import eve3back from '../assets/eve3_back.jpg';
import tailor1 from '../assets/hero_carousel_1.jpg';
import tailor1back from '../assets/tailor1_back.jpg';
import tailor2 from '../assets/hero_carousel_2.jpg';
import tailor2back from '../assets/tailor2_back.jpg';

export const essentialsEdit: Product[] = [
  {
    id: 'ess-01',
    name: 'The Everyday Linen Trouser',
    price: 32000,
    imageUrl: ess1,
    hoverImageUrl: ess1back,
    category: 'Essentials',
    badge: 'Best Seller',
    fabric: 'Premium Breathable Linen',
    occasion: 'Everyday Wear',
    garmentType: 'bottom',
    isBespoke: true,
    description:
      'Cut with a high sculpted waist and a fluid wide-leg drape that moves effortlessly through warm Lagos days and evening transitions. Finished with deep side pockets and generous seam allowances for an impeccable tailored fit.',
  },
  {
    id: 'ess-02',
    name: 'Neutral Silk Slip Dress',
    price: 45000,
    imageUrl: ess2,
    hoverImageUrl: ess2back,
    category: 'Essentials',
    badge: 'New Arrival',
    fabric: '100% Mulberry Silk',
    occasion: 'Day to Evening',
    garmentType: 'top_dress',
    isBespoke: true,
    description:
      'Bias-cut from lustrous champagne mulberry silk that skims the silhouette with quiet elegance. Delicate adjustable straps and a softly curved neckline make it effortless alone or layered beneath a structured blazer.',
  },
  {
    id: 'ess-03',
    name: 'Oversized Crisp Shirt',
    price: 28000,
    imageUrl: ess3,
    hoverImageUrl: ess3back,
    category: 'Essentials',
    fabric: 'Egyptian Cotton Poplin',
    occasion: 'Everyday Wear',
    garmentType: 'top_dress',
    isBespoke: true,
    description:
      'A foundational wardrobe piece tailored in crisp, breathable Egyptian cotton poplin. Designed with dropped shoulders, architectural cuffs, and a softly elongated hem for polished pairing with trousers or denim.',
  },
];

export const modernDenim: Product[] = [
  {
    id: 'denim-01',
    name: 'Tailored Denim Jacket',
    price: 55000,
    imageUrl: denim1,
    hoverImageUrl: denim1back,
    category: 'Denim',
    badge: 'Limited Edition',
    fabric: 'Heavyweight Cotton Denim',
    occasion: 'Modern Casual',
    garmentType: 'outerwear',
    isBespoke: true,
    description:
      'Structured heavyweight denim reimagined with atelier tailoring. Sharp lapels, tonal topstitching, and a subtly cinched waist give this classic silhouette a refined, elevated finish.',
  },
  {
    id: 'denim-02',
    name: 'Chic Cargo Denim',
    price: 42000,
    imageUrl: denim2,
    hoverImageUrl: denim2back,
    category: 'Denim',
    fabric: 'Soft Stretch Denim',
    occasion: 'Modern Casual',
    garmentType: 'bottom',
    isBespoke: true,
    description:
      'High-rise wide-leg cargo trousers engineered in soft stretch denim for all-day comfort without losing shape. Minimalist welt pockets balance utilitarian edge with clean modern lines.',
  },
];

export const eveningGlamour: Product[] = [
  {
    id: 'eve-01',
    name: 'Noir Velvet Cocktail Dress',
    price: 85000,
    imageUrl: eve1,
    hoverImageUrl: eve1back,
    category: 'Evening',
    badge: 'Bespoke Available',
    fabric: 'Plush Silk Velvet',
    occasion: 'Evening & Cocktail',
    garmentType: 'top_dress',
    isBespoke: true,
    description:
      'Crafted from rich light-absorbing silk velvet with hand-draped ruching that contours the waist and hips. Designed to command intimate dinners, celebrations, and elevated night-out events.',
  },
  {
    id: 'eve-02',
    name: 'Architectural Evening Gown',
    price: 120000,
    imageUrl: eve2,
    hoverImageUrl: eve2back,
    category: 'Evening',
    fabric: 'Structured Mikado Silk',
    occasion: 'Owambe & Gala',
    garmentType: 'top_dress',
    isBespoke: true,
    description:
      'Floor-length couture craftsmanship cut from luminous structured Mikado silk. Features sculpted bodice boning, dramatic volume at the hem, and full silk-blend lining tailored exclusively to your frame.',
  },
  {
    id: 'eve-03',
    name: 'Embellished Gala Dress',
    price: 150000,
    imageUrl: eve3,
    hoverImageUrl: eve3back,
    category: 'Evening',
    badge: 'Pre-Order',
    fabric: 'Hand-Beaded Tulle',
    occasion: 'Owambe & Gala',
    garmentType: 'top_dress',
    isPreOrder: true,
    isBespoke: true,
    description:
      'Intricately hand-embellished over sheer champagne tulle by our Lagos artisans. Every motif catches ambient evening light with understated opulence—available for complimentary bespoke sizing.',
  },
];

export const bespokeTailoring: Product[] = [
  {
    id: 'tailor-01',
    name: 'Oversized Power Suit',
    price: 95000,
    imageUrl: tailor1,
    hoverImageUrl: tailor1back,
    category: 'Tailoring',
    badge: 'Signature Piece',
    fabric: 'Italian Wool Blend',
    occasion: 'Executive & Evening',
    garmentType: 'set',
    isBespoke: true,
    description:
      'A commanding two-piece suit tailored from breathable Italian wool blend. Pairs a crisp relaxed-shoulder single-breasted blazer with full-length pleated trousers for effortless authority from boardroom to dinner.',
  },
  {
    id: 'tailor-02',
    name: 'Structured Trench Coat',
    price: 110000,
    imageUrl: tailor2,
    hoverImageUrl: tailor2back,
    category: 'Tailoring',
    fabric: 'Cotton Gabardine',
    occasion: 'Statement Outerwear',
    garmentType: 'outerwear',
    isBespoke: true,
    description:
      'Impeccably tailored outerwear crafted from water-resistant matte cotton gabardine. Detailed with a storm flap, horn buttons, and a generous waist tie to frame every silhouette year-round.',
  },
];

export const allCatalogProducts: Product[] = [
  ...essentialsEdit,
  ...eveningGlamour,
  ...bespokeTailoring,
  ...modernDenim,
];

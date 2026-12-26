import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../types';

interface LookbookItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  imageUrl: string;
  productId: string;
  hotspot: { x: number; y: number };
}

const lookbookItems: LookbookItem[] = [
  {
    id: 'evening',
    title: 'Evening & Occasion',
    tagline: 'Statement Silhouettes for Celebrations',
    description:
      'Rich silk velvet, structured Mikado silk, and hand-embellished evening dresses tailored to flatter every curve with quiet confidence.',
    imageUrl: '/images/Beautiful_Nigerian_woman_wearing_a_202605290957.jpeg',
    productId: 'eve-01',
    hotspot: { x: 50, y: 66 },
  },
  {
    id: 'tailoring',
    title: 'Executive Tailoring',
    tagline: 'Precision Cuts for Modern Authority',
    description:
      'Crisp single-breasted blazers, pleated trousers, and architectural coats engineered from breathable wool blends and cotton gabardine.',
    imageUrl: '/images/Stylish_Nigerian_businesswoman_wearing_a_202605291126.jpeg',
    productId: 'tailor-01',
    hotspot: { x: 46, y: 58 },
  },
  {
    id: 'gala',
    title: 'Gala & Red Carpet',
    tagline: 'Sculpted Couture Form',
    description:
      'Floor-grazing Mikado gowns drafted to your individual measurements with generous seam allowances and silk-blend lining.',
    imageUrl: '/images/Beautiful_Nigerian_woman_in_a_202605291051.jpeg',
    productId: 'eve-02',
    hotspot: { x: 54, y: 52 },
  },
  {
    id: 'essentials',
    title: 'Elevated Essentials',
    tagline: 'Breathable Luxury for Every Day',
    description:
      'Bias-cut mulberry silk slips, wide-leg linen trousers, and crisp Egyptian cotton shirting crafted for effortless daily dressing.',
    imageUrl: '/images/Ultra-realistic_Nigerian_female_fashion_model_202605290956.jpeg',
    productId: 'ess-02',
    hotspot: { x: 48, y: 64 },
  },
];

interface LookbookProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export function Lookbook({ products, onSelectProduct }: LookbookProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === lookbookItems.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? lookbookItems.length - 1 : prev - 1));
  };

  const activeSlide = lookbookItems[currentIndex];
  const featuredProduct =
    products.find((p) => p.id === activeSlide.productId) || products[0] || null;

  return (
    <section
      id="lookbook-section"
      aria-label="Seasonal lookbook"
      className="py-20 md:py-28 bg-obsidian editorial-grain text-ivory overflow-hidden scroll-mt-20 border-y border-gold/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
          <div>
            <span className="text-[11px] text-gold uppercase tracking-[0.24em] font-medium block mb-2">
              The Lookbook
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-normal tracking-tight text-ivory">
              Dressed for Every Moment
            </h2>
          </div>
          <p className="text-sm text-ivory/70 max-w-sm leading-relaxed">
            Explore our signature edits and tap the highlighted piece to select your size or request custom tailoring.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Image Panel */}
          <div className="lg:col-span-7 relative aspect-[4/3] sm:aspect-[5/4] lg:aspect-[4/3] overflow-hidden bg-charcoal border border-ivory/10">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeSlide.id}
                src={activeSlide.imageUrl}
                alt={activeSlide.title}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="w-full h-full object-cover object-top"
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent pointer-events-none" />

            {/* Interactive Hotspot */}
            {featuredProduct && (
              <button
                type="button"
                onClick={() => onSelectProduct(featuredProduct)}
                aria-label={`Shop ${featuredProduct.name}`}
                style={{ top: `${activeSlide.hotspot.y}%`, left: `${activeSlide.hotspot.x}%` }}
                className="absolute z-20 -translate-x-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center group/spot cursor-pointer"
              >
                <span className="w-8 h-8 rounded-full bg-ivory/30 backdrop-blur-xs flex items-center justify-center border border-ivory/80">
                  <span className="w-2.5 h-2.5 rounded-full bg-ivory group-hover/spot:scale-125 transition-transform" />
                </span>
                <span className="absolute top-full mt-1 whitespace-nowrap bg-ivory text-obsidian text-[10px] font-medium uppercase tracking-[0.16em] px-3 py-1.5 shadow-lg opacity-0 group-hover/spot:opacity-100 transition-opacity pointer-events-none">
                  Shop {featuredProduct.name}
                </span>
              </button>
            )}

            {/* Prev / Next Controls */}
            <div className="absolute inset-x-3 sm:inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-20">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous lookbook slide"
                className="pointer-events-auto min-w-[44px] min-h-[44px] rounded-full bg-obsidian/55 hover:bg-obsidian text-ivory backdrop-blur-xs border border-ivory/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next lookbook slide"
                className="pointer-events-auto min-w-[44px] min-h-[44px] rounded-full bg-obsidian/55 hover:bg-obsidian text-ivory backdrop-blur-xs border border-ivory/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Description Panel */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            <span className="text-[11px] text-gold font-medium uppercase tracking-[0.22em] border-b border-ivory/15 pb-3 self-start">
              Edit 0{currentIndex + 1} / 0{lookbookItems.length}
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <h3 className="font-serif text-3xl md:text-4xl font-normal text-ivory leading-tight">
                  {activeSlide.title}
                </h3>
                <p className="text-xs text-gold uppercase tracking-[0.18em]">
                  {activeSlide.tagline}
                </p>
                <p className="text-sm text-ivory/75 leading-relaxed">
                  {activeSlide.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-2 pt-2">
              {lookbookItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`View ${item.title} look`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === idx ? 'w-8 bg-gold' : 'w-2 bg-ivory/30 hover:bg-ivory/60'
                  }`}
                />
              ))}
            </div>

            {featuredProduct && (
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => onSelectProduct(featuredProduct)}
                  className="min-h-[48px] bg-ivory text-obsidian hover:bg-sand px-8 py-3.5 text-xs font-medium tracking-[0.2em] uppercase transition-colors cursor-pointer"
                >
                  Shop This Piece
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

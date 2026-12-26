import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, X, Ruler, Scissors, Truck } from 'lucide-react';
import { Product } from '../types';
import { CurrencyCode, formatPrice } from '../utils/currency';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  currency: CurrencyCode;
  onAddToCart: (product: Product, size: string) => void;
  onBespokeClick: (product: Product) => void;
  onSizeGuideClick: () => void;
  isWishlisted?: boolean;
  onToggleWishlist?: (product: Product) => void;
}

const STANDARD_SIZES = ['UK 6', 'UK 8', 'UK 10', 'UK 12', 'UK 14', 'UK 16', 'UK 18', 'UK 20', 'UK 22', 'UK 24'];

export function ProductDetailModal({
  product,
  isOpen,
  onClose,
  currency,
  onAddToCart,
  onBespokeClick,
  onSizeGuideClick,
  isWishlisted = false,
  onToggleWishlist,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('UK 10');
  const [activeImage, setActiveImage] = useState<string>('');

  useEffect(() => {
    if (product) {
      setActiveImage(product.imageUrl);
      setSelectedSize('UK 10');
    }
  }, [product]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const images = product
    ? [product.imageUrl, product.hoverImageUrl].filter((u): u is string => Boolean(u))
    : [];

  return (
    <AnimatePresence>
      {isOpen && product && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-0 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-obsidian/65 backdrop-blur-xs"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full h-full sm:h-auto sm:max-h-[90vh] max-w-4xl bg-ivory sm:rounded-2xl shadow-2xl overflow-y-auto md:overflow-hidden flex flex-col md:flex-row border border-obsidian/10"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="fixed sm:absolute top-3 right-3 z-30 min-w-[44px] min-h-[44px] rounded-full bg-ivory/95 hover:bg-sand text-obsidian flex items-center justify-center shadow-sm border border-obsidian/10 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            {/* Gallery Column */}
            <div className="w-full md:w-[48%] bg-sand flex flex-col shrink-0">
              <div className="relative aspect-[3/4] md:aspect-auto md:flex-1 max-h-[55vh] md:max-h-none overflow-hidden">
                <img
                  src={activeImage || product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover object-top"
                />
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-ivory/95 text-obsidian text-[10px] font-medium uppercase tracking-[0.14em] px-3 py-1 border border-obsidian/10">
                    {product.badge}
                  </span>
                )}
              </div>

              {images.length > 1 && (
                <div className="flex gap-2 p-3 bg-ivory/70 border-t border-obsidian/10">
                  {images.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImage(imgUrl)}
                      aria-label={`View angle ${idx + 1}`}
                      className={`w-16 h-20 overflow-hidden border-2 transition-colors cursor-pointer ${
                        activeImage === imgUrl ? 'border-obsidian' : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img src={imgUrl} alt="" className="w-full h-full object-cover object-top" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Content Column */}
            <div className="w-full md:w-[52%] p-6 sm:p-8 lg:p-10 flex flex-col md:overflow-y-auto">
              <div className="border-b border-obsidian/10 pb-5 mb-5">
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-gold-dark font-medium mb-2">
                  {product.category}
                  {product.fabric ? ` • ${product.fabric}` : ''}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-obsidian leading-tight">
                  {product.name}
                </h2>
                <p className="text-xl font-medium text-obsidian mt-2.5">
                  {formatPrice(product.price, currency)}
                </p>
              </div>

              <p className="text-sm text-muted leading-relaxed mb-6">
                {product.description ||
                  'Handcrafted in our Victoria Island atelier with natural fabrics and generous seam allowances for an impeccable fit.'}
              </p>

              {/* Inline Size Selector */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] uppercase tracking-[0.18em] font-semibold text-obsidian">
                    Select Size &mdash; <span className="text-gold-dark">{selectedSize}</span>
                  </span>
                  <button
                    type="button"
                    onClick={onSizeGuideClick}
                    className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-muted hover:text-obsidian underline underline-offset-4 cursor-pointer min-h-[32px]"
                  >
                    <Ruler size={13} />
                    Size Guide
                  </button>
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {STANDARD_SIZES.map((size) => {
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-h-[44px] text-xs font-medium tracking-wide border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-obsidian text-ivory border-obsidian'
                            : 'bg-white text-obsidian border-obsidian/15 hover:border-obsidian'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 mt-auto">
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(product, selectedSize);
                      onClose();
                    }}
                    className="flex-1 min-h-[50px] bg-obsidian hover:bg-charcoal text-ivory text-xs font-medium uppercase tracking-[0.2em] transition-colors cursor-pointer"
                  >
                    Add to Bag &mdash; {selectedSize}
                  </button>
                  {onToggleWishlist && (
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product)}
                      aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                      className={`min-w-[50px] min-h-[50px] border flex items-center justify-center transition-colors cursor-pointer ${
                        isWishlisted
                          ? 'border-gold-dark bg-sand text-gold-dark'
                          : 'border-obsidian/20 bg-white text-obsidian hover:border-obsidian'
                      }`}
                    >
                      <Heart size={19} className={isWishlisted ? 'fill-gold-dark' : ''} />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBespokeClick(product);
                  }}
                  className="w-full min-h-[48px] bg-sand/70 hover:bg-sand text-obsidian border border-obsidian/15 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Scissors size={14} className="text-gold-dark" />
                  Request Complimentary Bespoke Fit
                </button>
              </div>

              {/* Trust Footnote */}
              <div className="mt-5 pt-4 border-t border-obsidian/10 flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Scissors size={13} className="text-gold-dark" />
                  Zero custom fitting fee
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Truck size={13} className="text-gold-dark" />
                  Worldwide DHL Express
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

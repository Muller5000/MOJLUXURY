import React from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { Product } from '../types';
import { CurrencyCode, formatPrice } from '../utils/currency';

interface ProductCardProps {
  product: Product;
  currency: CurrencyCode;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onQuickAddSize?: (product: Product, size: string) => void;
  isWishlisted?: boolean;
  onToggleWishlist?: (product: Product) => void;
}

const QUICK_SIZES = ['UK 8', 'UK 10', 'UK 12', 'UK 14', 'UK 16'];

export function ProductCard({
  product,
  currency,
  onSelectProduct,
  onQuickAdd,
  onQuickAddSize,
  isWishlisted = false,
  onToggleWishlist,
}: ProductCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      onClick={() => onSelectProduct(product)}
      className="group flex flex-col cursor-pointer w-full"
    >
      {/* Image Frame */}
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-sand mb-3.5 border border-obsidian/10 shadow-[0_4px_20px_rgba(20,17,15,0.04)] group-hover:shadow-[0_14px_34px_rgba(20,17,15,0.12)] transition-shadow duration-300">
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          className={`w-full h-full object-cover object-top transition-all duration-700 ease-out ${
            product.hoverImageUrl
              ? 'group-hover:opacity-0'
              : 'group-hover:scale-105'
          }`}
        />

        {product.hoverImageUrl && (
          <img
            src={product.hoverImageUrl}
            alt={`${product.name} alternate view`}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-top opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
          />
        )}

        {/* Single Clean Top-Left Badge */}
        {product.badge && (
          <span className="absolute top-2.5 left-2.5 max-w-[calc(100%-56px)] truncate bg-ivory/95 backdrop-blur-xs text-obsidian text-[8.5px] sm:text-[10px] font-medium uppercase tracking-[0.12em] sm:tracking-[0.14em] px-2 sm:px-2.5 py-1 border border-obsidian/10 z-10">
            {product.badge}
          </span>
        )}

        {/* Top-Right Wishlist Button (44px tap target) */}
        {onToggleWishlist && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product);
            }}
            aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            className="absolute top-1.5 right-1.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full z-10 cursor-pointer"
          >
            <span className="w-8 h-8 rounded-full bg-ivory/90 hover:bg-ivory flex items-center justify-center shadow-xs transition-all duration-200 hover:scale-105 active:scale-95">
              <Heart
                size={15}
                strokeWidth={1.6}
                className={isWishlisted ? 'fill-gold-dark text-gold-dark' : 'text-obsidian'}
              />
            </span>
          </button>
        )}

        {/* Desktop Frosted-Glass Quick-Size Bar */}
        <div className="hidden md:flex flex-col gap-2 absolute inset-x-0 bottom-0 p-2.5 bg-ivory/92 backdrop-blur-md border-t border-obsidian/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] z-20">
          <div className="flex items-center justify-between px-0.5">
            <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
              Quick Add
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onQuickAdd(product);
              }}
              className="text-[9px] font-medium uppercase tracking-[0.14em] text-obsidian hover:text-gold-dark underline underline-offset-2 transition-colors cursor-pointer"
            >
              Quick View
            </button>
          </div>

          <div className="grid grid-cols-5 gap-1">
            {QUICK_SIZES.map((size) => (
              <button
                key={size}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onQuickAddSize) {
                    onQuickAddSize(product, size);
                  } else {
                    onQuickAdd(product);
                  }
                }}
                aria-label={`Quick add ${product.name} in ${size}`}
                className="min-h-[34px] text-[10px] font-medium text-obsidian bg-white/90 border border-obsidian/15 hover:bg-obsidian hover:text-ivory hover:border-obsidian active:scale-95 transition-all duration-200 cursor-pointer"
              >
                {size.replace('UK ', '')}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Details */}
      <div className="flex flex-col text-left space-y-1 flex-1">
        <span className="text-[10px] text-muted uppercase tracking-[0.16em] truncate">
          {product.fabric || product.category}
        </span>
        <h3 className="text-sm sm:text-[15px] font-serif font-medium text-obsidian leading-snug group-hover:text-gold-dark transition-colors line-clamp-2">
          {product.name}
        </h3>
        <div className="pt-0.5 flex items-center justify-between gap-2">
          <span className="text-sm font-medium text-obsidian">
            {formatPrice(product.price, currency)}
          </span>
          <span className="md:hidden text-[10px] uppercase tracking-[0.14em] text-gold-dark font-medium">
            Select Size
          </span>
        </div>
      </div>
    </motion.article>
  );
}

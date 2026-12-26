import React from 'react';
import { Heart } from 'lucide-react';
import { Product } from '../types';
import { CurrencyCode, formatPrice } from '../utils/currency';

interface ProductCardProps {
  product: Product;
  currency: CurrencyCode;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  isWishlisted?: boolean;
  onToggleWishlist?: (product: Product) => void;
}

export function ProductCard({
  product,
  currency,
  onSelectProduct,
  onQuickAdd,
  isWishlisted = false,
  onToggleWishlist,
}: ProductCardProps) {
  return (
    <article
      onClick={() => onSelectProduct(product)}
      className="group flex flex-col cursor-pointer w-full"
    >
      {/* Image Frame */}
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-sand mb-3.5 border border-obsidian/5">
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
            <span className="w-8 h-8 rounded-full bg-ivory/90 hover:bg-ivory flex items-center justify-center shadow-xs transition-colors">
              <Heart
                size={15}
                strokeWidth={1.6}
                className={isWishlisted ? 'fill-gold-dark text-gold-dark' : 'text-obsidian'}
              />
            </span>
          </button>
        )}

        {/* Desktop Hover Action */}
        <div className="hidden md:block absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] z-20">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickAdd(product);
            }}
            className="w-full min-h-[44px] bg-ivory/95 hover:bg-obsidian text-obsidian hover:text-ivory backdrop-blur-xs text-[10px] font-medium uppercase tracking-[0.18em] border border-obsidian/10 transition-colors cursor-pointer"
          >
            Quick View / Select Size
          </button>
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
    </article>
  );
}

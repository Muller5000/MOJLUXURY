import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, X, ShoppingBag, Trash2 } from 'lucide-react';
import { Product } from '../types';
import { CurrencyCode, formatPrice } from '../utils/currency';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistItems: Product[];
  currency: CurrencyCode;
  onRemoveItem: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
}

export function WishlistDrawer({
  isOpen,
  onClose,
  wishlistItems,
  currency,
  onRemoveItem,
  onSelectProduct,
}: WishlistDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-obsidian/60 backdrop-blur-xs z-[50]"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Saved wishlist"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 w-full sm:max-w-md bg-ivory shadow-2xl z-[55] flex flex-col border-l border-obsidian/10"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-obsidian/10 flex items-center justify-between bg-sand/60">
              <div className="flex items-center gap-2.5">
                <Heart size={18} className="text-gold-dark fill-gold-dark" />
                <h2 className="text-xl font-serif text-obsidian">
                  Wishlist ({wishlistItems.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close wishlist"
                className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-full hover:bg-obsidian/5 text-muted hover:text-obsidian transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-5">
              {wishlistItems.length === 0 ? (
                <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center space-y-4">
                  <Heart size={42} strokeWidth={1.2} className="text-muted/60" />
                  <div className="space-y-1">
                    <p className="text-obsidian font-serif text-xl">Your wishlist is empty</p>
                    <p className="text-xs text-muted max-w-[240px]">
                      Save your favorite ready-to-wear and bespoke silhouettes here.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 min-h-[46px] px-7 bg-obsidian hover:bg-charcoal text-ivory text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
                  >
                    Explore Collection
                  </button>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {wishlistItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3.5 p-3 bg-white border border-obsidian/10"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProduct(item);
                        }}
                        className="w-20 aspect-[3/4] shrink-0 bg-sand overflow-hidden cursor-pointer"
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </button>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-serif text-sm text-obsidian leading-snug line-clamp-2">
                              {item.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.id)}
                              aria-label={`Remove ${item.name} from wishlist`}
                              className="min-w-[36px] min-h-[36px] -mt-1 -mr-1 flex items-center justify-center text-muted hover:text-red-700 transition-colors cursor-pointer shrink-0"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                          <p className="text-[10px] uppercase tracking-[0.14em] text-muted mt-0.5">
                            {item.category}
                          </p>
                          <p className="text-sm font-medium text-obsidian mt-1">
                            {formatPrice(item.price, currency)}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectProduct(item);
                          }}
                          className="mt-2 w-full min-h-[40px] bg-obsidian hover:bg-charcoal text-ivory text-[10px] uppercase tracking-[0.18em] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <ShoppingBag size={13} />
                          Select Size &amp; Add
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

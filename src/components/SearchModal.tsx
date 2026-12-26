import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X } from 'lucide-react';
import { Product } from '../types';
import { CurrencyCode, formatPrice } from '../utils/currency';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  currency: CurrencyCode;
  onSelectProduct: (product: Product) => void;
}

export function SearchModal({
  isOpen,
  onClose,
  products,
  currency,
  onSelectProduct,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 60);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products.filter((p) => {
      const haystack = [
        p.name,
        p.category,
        p.fabric,
        p.occasion,
        p.description,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, products]);

  const quickTerms = ['Silk', 'Linen', 'Evening', 'Suit', 'Denim'];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center pt-16 sm:pt-24 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-obsidian/60 backdrop-blur-xs"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search catalog"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl bg-ivory rounded-2xl shadow-2xl border border-obsidian/10 overflow-hidden max-h-[80vh] flex flex-col"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-obsidian/10">
              <Search size={19} className="text-muted shrink-0" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dresses, tailoring, silk, denim..."
                className="flex-1 bg-transparent text-sm sm:text-base text-obsidian placeholder:text-muted/70 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs uppercase tracking-wider text-muted hover:text-obsidian px-2 py-1 cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full hover:bg-sand text-muted hover:text-obsidian transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Suggested Terms */}
            <div className="px-5 py-3 bg-sand/50 border-b border-obsidian/5 flex items-center gap-2 overflow-x-auto no-scrollbar">
              <span className="text-[10px] uppercase tracking-[0.18em] text-muted font-medium shrink-0 mr-1">
                Popular:
              </span>
              {quickTerms.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="px-3 py-1 rounded-full text-xs bg-ivory border border-obsidian/10 text-obsidian/80 hover:border-gold hover:text-gold-dark transition-colors shrink-0 cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>

            {/* Results List */}
            <div className="p-5 overflow-y-auto flex-1">
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted font-medium mb-3">
                {query.trim()
                  ? `${results.length} matching ${results.length === 1 ? 'piece' : 'pieces'}`
                  : 'Featured Pieces'}
              </p>

              {results.length === 0 ? (
                <div className="py-12 text-center space-y-2">
                  <p className="font-serif text-lg text-obsidian">No matching pieces found</p>
                  <p className="text-xs text-muted">
                    Try searching for &ldquo;silk&rdquo;, &ldquo;linen&rdquo;, &ldquo;gown&rdquo;, or &ldquo;suit&rdquo;.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {results.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        onSelectProduct(product);
                        onClose();
                      }}
                      className="flex items-center gap-3.5 p-2.5 rounded-xl bg-white/70 hover:bg-sand/80 border border-obsidian/5 hover:border-obsidian/15 transition-all text-left cursor-pointer group"
                    >
                      <div className="w-16 h-20 rounded-lg overflow-hidden bg-sand shrink-0">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="block text-[10px] uppercase tracking-[0.16em] text-gold-dark font-medium">
                          {product.category}
                        </span>
                        <span className="block font-serif text-sm text-obsidian truncate mt-0.5">
                          {product.name}
                        </span>
                        <span className="block text-xs font-medium text-obsidian/80 mt-1">
                          {formatPrice(product.price, currency)}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

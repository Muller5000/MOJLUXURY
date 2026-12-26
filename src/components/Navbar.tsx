import React, { useState, useEffect } from 'react';
import { Menu, Search, ShoppingBag, X, Heart, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CurrencyCode, CURRENCY_META } from '../utils/currency';
import { STORE_CATEGORIES } from '../utils/storeConfig';

interface NavbarProps {
  onSelectCategory: (category: string) => void;
  onScrollToSection: (sectionId: string) => void;
  cartCount: number;
  onCartClick: () => void;
  onTrackOrderClick: () => void;
  wishlistCount: number;
  onWishlistClick: () => void;
  onSearchClick: () => void;
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
}

export function Navbar({
  onSelectCategory,
  onScrollToSection,
  cartCount,
  onCartClick,
  onTrackOrderClick,
  wishlistCount,
  onWishlistClick,
  onSearchClick,
  currency,
  onCurrencyChange,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isMobileMenuOpen]);

  const handleCategoryClick = (value: string) => {
    onSelectCategory(value);
    onScrollToSection('products-section');
    setIsMobileMenuOpen(false);
  };

  const handleNavScroll = (sectionId: string) => {
    onScrollToSection(sectionId);
    setIsMobileMenuOpen(false);
  };

  const collectionCategories = STORE_CATEGORIES.filter((c) => c.value !== 'all');

  return (
    <>
      {/* Sleek single-line announcement bar */}
      <div className="bg-obsidian text-ivory/90 text-[10px] sm:text-[11px] tracking-[0.16em] sm:tracking-[0.18em] uppercase py-2.5 px-3 text-center border-b border-ivory/10">
        <span className="sm:hidden">Complimentary Bespoke Fit &bull; Worldwide DHL</span>
        <span className="hidden sm:inline">Complimentary Bespoke Tailoring &bull; Free Lagos Delivery Over &#8358;150k &bull; Worldwide DHL</span>
      </div>

      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-ivory/95 backdrop-blur-md border-obsidian/10 shadow-[0_4px_24px_rgba(20,17,15,0.06)] py-2.5'
            : 'bg-ivory/95 backdrop-blur-sm border-obsidian/10 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center gap-2">
            {/* Mobile Menu Button */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center text-obsidian hover:text-gold-dark transition-colors cursor-pointer"
              >
                <Menu size={22} strokeWidth={1.6} />
              </button>
            </div>

            {/* Brand Wordmark */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-serif text-xl sm:text-2xl tracking-[0.2em] font-semibold text-obsidian hover:text-gold-dark transition-colors whitespace-nowrap"
            >
              MOJ<span className="text-gold">LUXURY</span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-7 xl:space-x-9" aria-label="Primary navigation">
              <button
                type="button"
                onClick={() => handleCategoryClick('all')}
                className="nav-link-underline text-xs font-medium tracking-[0.16em] uppercase text-obsidian hover:text-gold-dark transition-colors py-2 cursor-pointer"
              >
                Shop All
              </button>

              <div className="relative group">
                <button
                  type="button"
                  onClick={() => handleCategoryClick('all')}
                  className="nav-link-underline text-xs font-medium tracking-[0.16em] uppercase text-obsidian hover:text-gold-dark transition-colors inline-flex items-center gap-1 py-2 cursor-pointer"
                >
                  Collections
                  <ChevronDown size={13} className="transition-transform group-hover:rotate-180" />
                </button>
                <div className="absolute left-0 top-full pt-1 w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="bg-ivory border border-obsidian/10 shadow-[0_12px_40px_rgba(20,17,15,0.1)] rounded-xl py-2 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => handleCategoryClick('all')}
                      className="w-full text-left px-4 py-2.5 text-xs tracking-[0.14em] uppercase text-obsidian hover:bg-sand hover:text-gold-dark transition-colors cursor-pointer"
                    >
                      All Pieces
                    </button>
                    {collectionCategories.map((cat) => (
                      <button
                        key={cat.value}
                        type="button"
                        onClick={() => handleCategoryClick(cat.value)}
                        className="w-full text-left px-4 py-2.5 text-xs tracking-[0.14em] uppercase text-obsidian/80 hover:bg-sand hover:text-gold-dark transition-colors cursor-pointer"
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleNavScroll('lookbook-section')}
                className="nav-link-underline text-xs font-medium tracking-[0.16em] uppercase text-obsidian hover:text-gold-dark transition-colors py-2 cursor-pointer"
              >
                Lookbook
              </button>

              <button
                type="button"
                onClick={() => handleNavScroll('bespoke-section')}
                className="nav-link-underline text-xs font-medium tracking-[0.16em] uppercase text-obsidian hover:text-gold-dark transition-colors py-2 cursor-pointer"
              >
                Bespoke Atelier
              </button>

              <button
                type="button"
                onClick={onTrackOrderClick}
                className="nav-link-underline text-xs font-medium tracking-[0.16em] uppercase text-obsidian hover:text-gold-dark transition-colors py-2 cursor-pointer"
              >
                Track Order
              </button>
            </nav>

            {/* Right Utility Controls */}
            <div className="flex items-center space-x-1 sm:space-x-2">
              <div className="hidden sm:flex items-center mr-1">
                <label htmlFor="desktop-currency" className="sr-only">
                  Select currency
                </label>
                <select
                  id="desktop-currency"
                  value={currency}
                  onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
                  className="bg-transparent text-[11px] font-medium uppercase tracking-[0.14em] text-obsidian/80 hover:text-obsidian border border-obsidian/15 rounded-full px-3 py-1.5 min-h-[36px] cursor-pointer focus:outline-none focus:border-gold transition-colors"
                >
                  {(Object.keys(CURRENCY_META) as CurrencyCode[]).map((code) => (
                    <option key={code} value={code}>
                      {CURRENCY_META[code].label}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={onSearchClick}
                aria-label="Search catalog"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-obsidian hover:text-gold-dark transition-colors cursor-pointer"
              >
                <Search size={19} strokeWidth={1.6} />
              </button>

              <button
                type="button"
                onClick={onWishlistClick}
                aria-label="Open wishlist"
                className="min-w-[44px] min-h-[44px] hidden sm:flex items-center justify-center text-obsidian hover:text-gold-dark transition-colors relative cursor-pointer"
              >
                <Heart size={19} strokeWidth={1.6} />
                {wishlistCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 bg-gold-dark text-ivory text-[9px] min-w-[16px] h-[16px] px-1 flex items-center justify-center rounded-full font-semibold">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={onCartClick}
                aria-label="Open shopping bag"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-obsidian hover:text-gold-dark transition-colors relative cursor-pointer"
              >
                <ShoppingBag size={19} strokeWidth={1.6} />
                {cartCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 bg-obsidian text-ivory text-[9px] min-w-[16px] h-[16px] px-1 flex items-center justify-center rounded-full font-semibold">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-[50] bg-obsidian/55 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile navigation"
              className="fixed inset-y-0 left-0 z-[55] bg-ivory w-[84%] max-w-xs flex flex-col shadow-2xl border-r border-obsidian/10 overflow-y-auto"
            >
              <div className="px-5 py-4 flex justify-between items-center border-b border-obsidian/10">
                <span className="font-serif text-lg tracking-[0.2em] font-semibold text-obsidian">
                  MOJ<span className="text-gold">LUXURY</span>
                </span>
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-muted hover:text-obsidian cursor-pointer"
                >
                  <X size={22} />
                </button>
              </div>

              <div className="p-6 flex flex-col space-y-1 flex-1">
                <button
                  type="button"
                  onClick={() => handleCategoryClick('all')}
                  className="w-full text-left py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-obsidian border-b border-obsidian/10 cursor-pointer"
                >
                  Shop All Pieces
                </button>

                <div className="py-3 border-b border-obsidian/10 space-y-1">
                  <span className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-gold-dark mb-2">
                    Collections
                  </span>
                  {collectionCategories.map((cat) => (
                    <button
                      key={cat.value}
                      type="button"
                      onClick={() => handleCategoryClick(cat.value)}
                      className="w-full text-left py-2.5 pl-2 text-sm text-obsidian/85 hover:text-gold-dark transition-colors cursor-pointer"
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => handleNavScroll('lookbook-section')}
                  className="w-full text-left py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-obsidian border-b border-obsidian/10 cursor-pointer"
                >
                  Lookbook
                </button>
                <button
                  type="button"
                  onClick={() => handleNavScroll('bespoke-section')}
                  className="w-full text-left py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-obsidian border-b border-obsidian/10 cursor-pointer"
                >
                  Bespoke Atelier
                </button>
                <button
                  type="button"
                  onClick={() => handleNavScroll('shipping-returns-section')}
                  className="w-full text-left py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-obsidian border-b border-obsidian/10 cursor-pointer"
                >
                  Shipping &amp; Returns
                </button>
                <button
                  type="button"
                  onClick={() => handleNavScroll('contact-section')}
                  className="w-full text-left py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-obsidian border-b border-obsidian/10 cursor-pointer"
                >
                  Showroom &amp; Contact
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onWishlistClick();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full text-left py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-obsidian border-b border-obsidian/10 flex items-center justify-between cursor-pointer"
                >
                  <span>Wishlist</span>
                  {wishlistCount > 0 && (
                    <span className="bg-gold-dark text-ivory text-[10px] px-2 py-0.5 rounded-full">
                      {wishlistCount}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onTrackOrderClick();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full text-left py-3.5 text-xs font-semibold tracking-[0.18em] uppercase text-gold-dark border-b border-obsidian/10 cursor-pointer"
                >
                  Track My Order
                </button>
              </div>

              {/* Mobile Currency Selector */}
              <div className="p-6 border-t border-obsidian/10 bg-sand/60">
                <label
                  htmlFor="mobile-currency"
                  className="block text-[10px] uppercase tracking-[0.2em] font-semibold text-muted mb-2"
                >
                  Display Currency
                </label>
                <select
                  id="mobile-currency"
                  value={currency}
                  onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
                  className="w-full bg-ivory border border-obsidian/15 rounded-lg px-3.5 py-3 text-xs font-medium uppercase tracking-[0.14em] text-obsidian focus:outline-none focus:border-gold"
                >
                  {(Object.keys(CURRENCY_META) as CurrencyCode[]).map((code) => (
                    <option key={code} value={code}>
                      {CURRENCY_META[code].label}
                    </option>
                  ))}
                </select>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

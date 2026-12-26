import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Ruler, ShoppingBag } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EditorialStrip } from './components/EditorialStrip';
import { ProductCard } from './components/ProductCard';
import { Footer } from './components/Footer';
import { SizingModal } from './components/SizingModal';
import { TailoringModal } from './components/TailoringModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SearchModal } from './components/SearchModal';
import { CartDrawer } from './components/CartDrawer';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { OrderTracker } from './components/OrderTracker';
import { getSupabase } from './supabaseClient';
import { Chatbot } from './components/Chatbot';
import { Lookbook } from './components/Lookbook';
import { InfoHub } from './components/InfoHub';
import { AdminDashboard } from './components/AdminDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { WishlistDrawer } from './components/WishlistDrawer';
import { BrandPillars } from './components/BrandPillars';
import { allCatalogProducts } from './data/products';
import { Product, CartItem, CustomMeasurements } from './types';
import { CurrencyCode, formatPrice } from './utils/currency';
import { STORE_CATEGORIES } from './utils/storeConfig';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

function normalizeCategory(raw?: string): string {
  if (!raw) return 'Essentials';
  const lower = raw.toLowerCase();
  if (lower === 'featured' || lower === 'essentials' || lower === 'ready-to-wear') return 'Essentials';
  if (lower === 'dresses' || lower === 'evening') return 'Evening';
  if (lower === 'tailoring' || lower === 'bespoke') return 'Tailoring';
  if (lower === 'denim') return 'Denim';
  return raw;
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState(window.location.hash);

  // Catalog State (live Supabase products merged with curated fallback catalog)
  const [catalogProducts, setCatalogProducts] = useState<Product[]>(allCatalogProducts);

  // Display & Filter State
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [currency, setCurrency] = useState<CurrencyCode>(() => {
    try {
      const saved = localStorage.getItem('mojluxury_currency') as CurrencyCode | null;
      if (saved === 'NGN' || saved === 'USD' || saved === 'GBP') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'NGN';
  });

  // Modals & Drawers State
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [selectedBespokeProduct, setSelectedBespokeProduct] = useState<Product | null>(null);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [isWishlistDrawerOpen, setIsWishlistDrawerOpen] = useState(false);

  // Cart & Orders State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [successOrder, setSuccessOrder] = useState<{ reference: string; amount: number } | null>(null);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [prefilledTrackerRef, setPrefilledTrackerRef] = useState('');

  // Persist Currency
  const handleCurrencyChange = (nextCurrency: CurrencyCode) => {
    setCurrency(nextCurrency);
    try {
      localStorage.setItem('mojluxury_currency', nextCurrency);
    } catch {
      // Ignore storage errors
    }
  };

  // Load Cart & Wishlist from localStorage
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('mojluxury_cart');
      if (savedCart) setCart(JSON.parse(savedCart));
    } catch (e) {
      console.error('Failed to load shopping cart:', e);
    }

    try {
      const savedWishlist = localStorage.getItem('moj_luxury_wishlist');
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    } catch (e) {
      console.error('Failed to load wishlist:', e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('moj_luxury_wishlist', JSON.stringify(wishlist));
    } catch {
      // Ignore storage errors
    }
  }, [wishlist]);

  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    try {
      localStorage.setItem('mojluxury_cart', JSON.stringify(newCart));
    } catch (e) {
      console.error('Failed to save shopping cart:', e);
    }
  };

  // Hash Routing for Admin Dashboard
  useEffect(() => {
    const onHashChange = () => setCurrentRoute(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Fetch Live Products from Supabase & Merge with Curated Catalog
  useEffect(() => {
    const fetchProducts = async () => {
      const supabase = getSupabase();
      if (!supabase) return;

      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && data && data.length > 0) {
          const mappedDb: Product[] = data.map((p: any) => ({
            id: String(p.id),
            name: p.name,
            price: Number(p.price) || 0,
            imageUrl: p.image_url,
            hoverImageUrl: p.hover_image_url || undefined,
            category: normalizeCategory(p.category),
            badge: p.badge || undefined,
            badgeColor: p.badge_color || undefined,
            fabric: p.fabric || undefined,
            occasion: p.occasion || undefined,
            description: p.description || undefined,
            isPreOrder: Boolean(p.is_pre_order),
            isBespoke: true,
          }));

          const dbIds = new Set(mappedDb.map((item) => item.id));
          const remainingStatic = allCatalogProducts.filter((item) => !dbIds.has(item.id));
          setCatalogProducts([...mappedDb, ...remainingStatic]);
        }
      } catch (err) {
        console.warn('Supabase product sync skipped, using curated catalog:', err);
      }
    };

    fetchProducts();
  }, []);

  // Toggle Wishlist
  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      if (prev.some((item) => item.id === product.id)) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  // Add Item to Cart
  const handleAddToCart = (
    product: Product,
    size?: string,
    bespokeMeasurements?: CustomMeasurements
  ) => {
    const isBespoke = !!bespokeMeasurements;
    const existingIndex = cart.findIndex((item) => {
      if (item.product.id !== product.id) return false;
      if (isBespoke) {
        return (
          !!item.bespokeMeasurements &&
          JSON.stringify(item.bespokeMeasurements) === JSON.stringify(bespokeMeasurements)
        );
      }
      return item.selectedSize === size;
    });

    const newCart = [...cart];
    if (existingIndex > -1) {
      newCart[existingIndex].quantity += 1;
    } else {
      newCart.push({
        product,
        quantity: 1,
        selectedSize: isBespoke ? undefined : size,
        bespokeMeasurements: isBespoke ? bespokeMeasurements : undefined,
      });
    }

    saveCart(newCart);
    setIsCartOpen(true);
  };

  // Update Cart Quantity
  const handleUpdateQuantity = (
    productId: string,
    size?: string,
    isBespoke?: boolean,
    delta?: number
  ) => {
    if (!delta) return;
    const existingIndex = cart.findIndex((item) => {
      if (item.product.id !== productId) return false;
      return isBespoke ? !!item.bespokeMeasurements : item.selectedSize === size;
    });

    if (existingIndex === -1) return;

    const newCart = [...cart];
    const newQty = newCart[existingIndex].quantity + delta;
    if (newQty <= 0) {
      newCart.splice(existingIndex, 1);
    } else {
      newCart[existingIndex].quantity = newQty;
    }
    saveCart(newCart);
  };

  // Remove Cart Item
  const handleRemoveItem = (productId: string, size?: string, isBespoke?: boolean) => {
    const newCart = cart.filter((item) => {
      if (item.product.id !== productId) return true;
      return isBespoke ? !item.bespokeMeasurements : item.selectedSize !== size;
    });
    saveCart(newCart);
  };

  // Checkout Success Handler
  const handleCheckoutSuccess = async (reference: string, totalAmountNgn: number) => {
    setSuccessOrder({ reference, amount: totalAmountNgn });

    const supabase = getSupabase();
    if (supabase) {
      try {
        const { data: orderData, error: orderError } = await supabase
          .from('orders')
          .insert({
            reference,
            amount: totalAmountNgn,
            status: 'verified',
          })
          .select()
          .single();

        if (orderError) throw orderError;

        if (orderData) {
          const bespokeItems = cart.filter((item) => !!item.bespokeMeasurements);
          for (const item of bespokeItems) {
            if (item.bespokeMeasurements) {
              const m = item.bespokeMeasurements;
              await supabase.from('bespoke_measurements').insert({
                order_id: orderData.id,
                product_id: String(item.product.id),
                bust: m.bust || null,
                waist: m.waist || null,
                hips: m.hips || null,
                length: m.hemLength || m.inseam || null,
                notes: [
                  m.height ? `Height: ${m.height}` : '',
                  m.sleeveLength ? `Sleeve: ${m.sleeveLength}` : '',
                  m.notes || '',
                ]
                  .filter(Boolean)
                  .join(' | '),
              });
            }
          }

          await supabase.from('atelier_logs').insert([
            {
              order_reference: reference,
              log_text: 'Payment confirmed securely via Paystack.',
              category: 'system',
              log_time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
            },
            {
              order_reference: reference,
              log_text: 'Order queued at our Victoria Island atelier for preparation.',
              category: 'atelier',
              log_time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
            },
          ]);
        }
      } catch (err) {
        console.error('Supabase save error:', err);
      }
    }

    saveCart([]);
    setIsCartOpen(false);
  };

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Filtered & Sorted Products
  const visibleProducts = useMemo(() => {
    const filtered =
      selectedCategory === 'all'
        ? catalogProducts
        : catalogProducts.filter(
            (p) => normalizeCategory(p.category) === selectedCategory
          );

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    return filtered;
  }, [catalogProducts, selectedCategory, sortBy]);

  const totalBagCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const anyOverlayOpen =
    isSearchOpen ||
    isSizeGuideOpen ||
    !!activeProduct ||
    !!selectedBespokeProduct ||
    isCartOpen ||
    isWishlistDrawerOpen ||
    !!successOrder ||
    isTrackerOpen;

  if (currentRoute === '#admin') {
    return (
      <ErrorBoundary>
        <AdminDashboard />
      </ErrorBoundary>
    );
  }

  return (
    <div className="min-h-screen bg-ivory font-sans text-obsidian selection:bg-sand selection:text-obsidian flex flex-col">
      <Navbar
        onSelectCategory={(cat) => setSelectedCategory(cat)}
        onScrollToSection={handleScrollToSection}
        cartCount={totalBagCount}
        onCartClick={() => setIsCartOpen(true)}
        onTrackOrderClick={() => setIsTrackerOpen(true)}
        wishlistCount={wishlist.length}
        onWishlistClick={() => setIsWishlistDrawerOpen(true)}
        onSearchClick={() => setIsSearchOpen(true)}
        currency={currency}
        onCurrencyChange={handleCurrencyChange}
      />

      <main className="flex-1">
        <Hero
          onShopAll={() => {
            setSelectedCategory('all');
            handleScrollToSection('products-section');
          }}
          onExploreBespoke={() => handleScrollToSection('bespoke-section')}
        />

        <EditorialStrip
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            handleScrollToSection('products-section');
          }}
        />

        {/* Collections & Product Grid */}
        <section
          id="products-section"
          aria-label="Shop collections"
          className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20"
        >
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="text-[11px] text-gold-dark uppercase tracking-[0.24em] font-medium block mb-2">
              The Collection
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal tracking-tight text-obsidian mb-3">
              Ready-to-Wear &amp; Tailoring
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              Natural silks, breathable linen, modern denim, and architectural evening silhouettes&mdash;available in UK 6–24 or custom-fit to you.
            </p>
          </div>

          {/* Slim Bespoke & Sizing Utility Bar */}
          <div className="mb-10 bg-sand/60 border border-obsidian/10 px-5 py-4 flex flex-col sm:flex-row justify-between items-center gap-3 text-center sm:text-left">
            <p className="text-xs sm:text-sm text-obsidian/85">
              <strong>Complimentary Bespoke Fit:</strong> Request custom measurements on any piece at zero extra tailoring fee.
            </p>
            <button
              type="button"
              onClick={() => setIsSizeGuideOpen(true)}
              className="min-h-[44px] inline-flex items-center gap-2 bg-ivory hover:bg-obsidian text-obsidian hover:text-ivory border border-obsidian/20 px-5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer shrink-0"
            >
              <Ruler size={14} />
              Size Guide
            </button>
          </div>

          {/* Category Filter Tabs + Sort Control */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-5 border-b border-obsidian/10">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
              {STORE_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.value;
                return (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => setSelectedCategory(cat.value)}
                    className={`min-h-[44px] px-5 text-[11px] font-medium uppercase tracking-[0.16em] whitespace-nowrap transition-colors border cursor-pointer shrink-0 ${
                      active
                        ? 'bg-obsidian text-ivory border-obsidian'
                        : 'bg-ivory text-obsidian/80 border-obsidian/15 hover:border-obsidian hover:text-obsidian'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between md:justify-end gap-3 shrink-0">
              <span className="text-[11px] text-muted uppercase tracking-[0.14em]">
                {visibleProducts.length} {visibleProducts.length === 1 ? 'Piece' : 'Pieces'}
              </span>
              <label htmlFor="catalog-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-[44px] bg-white border border-obsidian/15 px-3.5 py-2 text-xs font-medium text-obsidian focus:outline-none focus:border-gold cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Product Grid (2-col on mobile, 4-col on desktop) */}
          {visibleProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-12">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  currency={currency}
                  onSelectProduct={(p) => setActiveProduct(p)}
                  onQuickAdd={(p) => setActiveProduct(p)}
                  onQuickAddSize={(p, size) => handleAddToCart(p, size)}
                  isWishlisted={wishlist.some((item) => item.id === product.id)}
                  onToggleWishlist={toggleWishlist}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 space-y-4">
              <p className="font-serif text-xl text-obsidian">
                No pieces found in this collection yet.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className="min-h-[44px] px-7 bg-obsidian text-ivory text-xs uppercase tracking-[0.18em] hover:bg-charcoal transition-colors cursor-pointer"
              >
                View All Pieces
              </button>
            </div>
          )}
        </section>

        {/* Editorial Lookbook */}
        <Lookbook
          products={catalogProducts}
          onSelectProduct={(p) => setActiveProduct(p)}
        />

        {/* Bespoke Atelier Split Feature & 3 Service Pillars */}
        <BrandPillars
          onShopTailoring={() => {
            setSelectedCategory('Tailoring');
            handleScrollToSection('products-section');
          }}
          onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
        />

        {/* Client Voices, House Story, Shipping & Returns, FAQs, Showroom & Contact */}
        <InfoHub currency={currency} />
      </main>

      <Footer
        onSelectCategory={(cat) => setSelectedCategory(cat)}
        onScrollToSection={handleScrollToSection}
        onSizeGuideClick={() => setIsSizeGuideOpen(true)}
        onTrackOrderClick={() => setIsTrackerOpen(true)}
        currency={currency}
        onCurrencyChange={handleCurrencyChange}
      />

      {/* Styling Concierge (hidden whenever any drawer/modal is open) */}
      <Chatbot hidden={anyOverlayOpen} />

      {/* Search Overlay */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={catalogProducts}
        currency={currency}
        onSelectProduct={(p) => setActiveProduct(p)}
      />

      {/* Unified Product Detail & Size Selection Modal */}
      <ProductDetailModal
        isOpen={!!activeProduct}
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        currency={currency}
        onAddToCart={(product, size) => handleAddToCart(product, size)}
        onBespokeClick={(product) => setSelectedBespokeProduct(product)}
        onSizeGuideClick={() => setIsSizeGuideOpen(true)}
        isWishlisted={activeProduct ? wishlist.some((item) => item.id === activeProduct.id) : false}
        onToggleWishlist={toggleWishlist}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistDrawerOpen}
        onClose={() => setIsWishlistDrawerOpen(false)}
        wishlistItems={wishlist}
        currency={currency}
        onRemoveItem={(id) => setWishlist((prev) => prev.filter((item) => item.id !== id))}
        onSelectProduct={(p) => setActiveProduct(p)}
      />

      {/* Size Guide Modal */}
      <AnimatePresence>
        {isSizeGuideOpen && (
          <SizingModal
            isOpen={isSizeGuideOpen}
            onClose={() => setIsSizeGuideOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Bespoke Custom Tailoring Modal */}
      <AnimatePresence>
        {selectedBespokeProduct && (
          <TailoringModal
            isOpen={!!selectedBespokeProduct}
            onClose={() => setSelectedBespokeProduct(null)}
            product={selectedBespokeProduct}
            onAddBespokeToCart={handleAddToCart}
          />
        )}
      </AnimatePresence>

      {/* 2-Step Shopping Bag & Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        currency={currency}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckoutSuccess={handleCheckoutSuccess}
      />

      {/* Order Confirmation Modal */}
      <AnimatePresence>
        {successOrder && (
          <OrderSuccessModal
            isOpen={!!successOrder}
            onClose={() => setSuccessOrder(null)}
            reference={successOrder.reference}
            amount={successOrder.amount}
            currency={currency}
            onTrackClick={(ref) => {
              setPrefilledTrackerRef(ref);
              setIsTrackerOpen(true);
              setSuccessOrder(null);
            }}
          />
        )}
      </AnimatePresence>

      {/* Order Tracker Modal */}
      <AnimatePresence>
        {isTrackerOpen && (
          <OrderTracker
            isOpen={isTrackerOpen}
            onClose={() => {
              setIsTrackerOpen(false);
              setPrefilledTrackerRef('');
            }}
            prefilledRef={prefilledTrackerRef}
          />
        )}
      </AnimatePresence>

      {/* Compact Mobile Bag Pill (hidden when any overlay is open) */}
      <AnimatePresence>
        {totalBagCount > 0 && !anyOverlayOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed bottom-5 left-5 z-30 md:hidden"
          >
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open shopping bag with ${totalBagCount} items`}
              className="min-h-[48px] bg-obsidian text-ivory shadow-[0_8px_28px_rgba(20,17,15,0.28)] border border-gold/40 rounded-full px-5 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] cursor-pointer"
            >
              <ShoppingBag size={15} />
              Bag ({totalBagCount}) &bull; {formatPrice(cart.reduce((s, i) => s + i.product.price * i.quantity, 0), currency)}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

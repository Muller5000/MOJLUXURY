import React, { useState } from 'react';
import { Check, Instagram, MessageCircle } from 'lucide-react';
import { CurrencyCode, CURRENCY_META } from '../utils/currency';
import { INSTAGRAM_URL, WHATSAPP_URL, STORE_CATEGORIES } from '../utils/storeConfig';

interface FooterProps {
  onSelectCategory: (category: string) => void;
  onScrollToSection: (sectionId: string) => void;
  onSizeGuideClick: () => void;
  onTrackOrderClick: () => void;
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
}

export function Footer({
  onSelectCategory,
  onScrollToSection,
  onSizeGuideClick,
  onTrackOrderClick,
  currency,
  onCurrencyChange,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const handleCat = (value: string) => {
    onSelectCategory(value);
    onScrollToSection('products-section');
  };

  return (
    <footer className="bg-obsidian text-ivory pt-16 pb-10 border-t border-ivory/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-14">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-5">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-serif text-2xl tracking-[0.2em] font-semibold text-ivory inline-block"
            >
              MOJ<span className="text-gold">LUXURY</span>
            </a>
            <p className="text-sm text-ivory/70 leading-relaxed max-w-xs">
              Contemporary Nigerian luxury ready-to-wear and complimentary bespoke tailoring, handcrafted in Victoria Island, Lagos.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MOJLUXURY on Instagram"
                className="w-10 h-10 rounded-full border border-ivory/20 flex items-center justify-center text-ivory/80 hover:border-gold hover:text-gold transition-colors"
              >
                <Instagram size={17} />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with MOJLUXURY on WhatsApp"
                className="w-10 h-10 rounded-full border border-ivory/20 flex items-center justify-center text-ivory/80 hover:border-gold hover:text-gold transition-colors"
              >
                <MessageCircle size={17} />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div className="md:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold mb-5">
              Shop
            </h3>
            <ul className="space-y-3 text-sm text-ivory/75">
              {STORE_CATEGORIES.map((cat) => (
                <li key={cat.value}>
                  <button
                    type="button"
                    onClick={() => handleCat(cat.value)}
                    className="hover:text-ivory transition-colors cursor-pointer text-left"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Client Care */}
          <div className="md:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold mb-5">
              Client Care
            </h3>
            <ul className="space-y-3 text-sm text-ivory/75">
              <li>
                <button
                  type="button"
                  onClick={onTrackOrderClick}
                  className="hover:text-ivory transition-colors cursor-pointer text-left"
                >
                  Track Order
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onSizeGuideClick}
                  className="hover:text-ivory transition-colors cursor-pointer text-left"
                >
                  Size Guide
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('shipping-returns-section')}
                  className="hover:text-ivory transition-colors cursor-pointer text-left"
                >
                  Shipping &amp; Returns
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('faqs-section')}
                  className="hover:text-ivory transition-colors cursor-pointer text-left"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('contact-section')}
                  className="hover:text-ivory transition-colors cursor-pointer text-left"
                >
                  Showroom &amp; Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Single Cohesive Newsletter */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Private List
            </h3>
            <p className="text-sm text-ivory/70 leading-relaxed">
              Receive early access to seasonal releases, private showroom appointments, and atelier notes.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2.5 bg-charcoal border border-gold/40 px-4 py-3.5 text-xs text-ivory">
                <Check size={16} className="text-gold shrink-0" />
                <span>Thank you &mdash; you are on the MOJLUXURY private list.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 bg-charcoal border border-ivory/20 px-4 py-3 text-sm text-ivory placeholder:text-ivory/45 focus:outline-none focus:border-gold"
                />
                <button
                  type="submit"
                  className="min-h-[46px] bg-ivory text-obsidian hover:bg-sand px-6 text-xs font-medium uppercase tracking-[0.18em] transition-colors cursor-pointer shrink-0"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Payments & Shipping Row */}
        <div className="py-6 border-t border-ivory/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px]">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 text-ivory/65">
            <span className="uppercase tracking-[0.16em] text-ivory/45 mr-1">Payments:</span>
            <span className="border border-ivory/20 px-2.5 py-1 uppercase tracking-wider text-ivory/80">
              Paystack (Cards &bull; Transfer &bull; USSD)
            </span>
          </div>
          <div className="flex items-center gap-2.5 text-ivory/65">
            <span className="uppercase tracking-[0.16em] text-ivory/45">Shipping:</span>
            <span className="border border-gold/40 px-2.5 py-1 uppercase tracking-wider text-gold">
              DHL Express Worldwide
            </span>
          </div>
        </div>

        {/* Bottom Copyright & Synced Currency */}
        <div className="pt-6 pb-8 sm:pb-2 sm:pr-16 border-t border-ivory/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="footer-currency" className="text-[10px] uppercase tracking-[0.16em] text-ivory/50">
              Currency
            </label>
            <select
              id="footer-currency"
              value={currency}
              onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
              className="bg-charcoal border border-ivory/20 text-ivory text-[11px] font-medium uppercase tracking-[0.14em] px-3 py-1.5 rounded-full focus:outline-none focus:border-gold cursor-pointer"
            >
              {(Object.keys(CURRENCY_META) as CurrencyCode[]).map((code) => (
                <option key={code} value={code}>
                  {CURRENCY_META[code].label}
                </option>
              ))}
            </select>
          </div>

          <p className="text-[11px] uppercase tracking-[0.18em] text-ivory/50">
            &copy; {new Date().getFullYear()} MOJLUXURY &bull; Victoria Island, Lagos
          </p>
        </div>
      </div>
    </footer>
  );
}

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, MapPin, Clock, MessageCircle, Check, Truck, RotateCcw } from 'lucide-react';
import heritageImage from '../assets/heritage_image.jpg';
import {
  SHIPPING_OPTIONS,
  WHATSAPP_URL,
  SUPPORT_EMAIL,
} from '../utils/storeConfig';
import { CurrencyCode, formatPrice } from '../utils/currency';

interface InfoHubProps {
  currency: CurrencyCode;
}

const faqs = [
  {
    q: 'How does ready-to-wear sizing work?',
    a: 'Our ready-to-wear garments follow an inclusive UK 6 to UK 24 size chart. Every piece includes generous internal seam allowances so it can easily be adjusted over time.',
  },
  {
    q: 'What is the turnaround time for complimentary bespoke tailoring?',
    a: 'Bespoke pieces are individually cut and finished in our Lagos atelier within 7–10 business days of receiving your measurements. Express 3–5 business day tailoring may be requested via WhatsApp.',
  },
  {
    q: 'How long does shipping take?',
    a: 'Lagos Standard arrives in 1–2 business days (complimentary on orders ₦150,000+), Lagos Same-Day Express arrives the same day for orders placed before 12 PM, interstate Nigerian orders take 3–5 business days, and worldwide DHL Express takes 5–7 business days.',
  },
  {
    q: 'Can I update my measurements after placing a bespoke order?',
    a: 'Fabric cutting begins 24 hours after payment confirmation. If you need to adjust any measurement, message our concierge on WhatsApp with your Order Reference as soon as possible and we will update it free of charge.',
  },
  {
    q: 'What is your returns and alteration policy?',
    a: 'Unworn standard-size ready-to-wear items with tags attached may be returned or exchanged within 7 days of delivery. Custom-cut bespoke garments are non-refundable, but we provide complimentary alterations at our Victoria Island showroom.',
  },
  {
    q: 'Are online payments secure?',
    a: 'Yes. All payments are processed securely by Paystack with encrypted debit/credit card, bank transfer, and USSD options. Your card details never touch our servers.',
  },
];

const testimonials = [
  {
    quote:
      'The bespoke tailoring was effortless. My Mikado silk gown arrived fitting like it had been pinned on me in person.',
    name: 'Adesua B.',
    location: 'Lagos',
    piece: 'Architectural Evening Gown',
  },
  {
    quote:
      'DHL delivery to London arrived in 5 days, beautifully wrapped. The linen trousers drape impeccably from morning meetings to dinner.',
    name: 'Dr. Chioma N.',
    location: 'London, UK',
    piece: 'The Everyday Linen Trouser',
  },
  {
    quote:
      'Visited the Victoria Island showroom for a fitting and left feeling completely understood. The Oversized Power Suit is now my favorite piece.',
    name: 'Kemi A.',
    location: 'Abuja',
    piece: 'Oversized Power Suit',
  },
];

export function InfoHub({ currency }: InfoHubProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [openPrivacy, setOpenPrivacy] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
    }, 6000);
  };

  return (
    <div className="w-full bg-ivory text-obsidian">
      {/* 1. CLIENT TESTIMONIALS */}
      <section
        id="testimonials-section"
        aria-label="Client stories"
        className="py-20 md:py-24 bg-sand/55 border-y border-obsidian/10 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-[11px] text-gold-dark uppercase tracking-[0.24em] font-medium block mb-2">
              Client Voices
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-normal text-obsidian">
              Worn &amp; Loved Worldwide
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((item) => (
              <blockquote
                key={item.name}
                className="bg-ivory border border-obsidian/10 p-8 flex flex-col justify-between space-y-6"
              >
                <p className="font-serif italic text-base text-obsidian/90 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="border-t border-obsidian/10 pt-4 flex items-end justify-between gap-3">
                  <div>
                    <cite className="not-italic block text-xs font-semibold uppercase tracking-[0.16em] text-obsidian">
                      {item.name}
                    </cite>
                    <span className="block text-[11px] text-muted mt-0.5">{item.location}</span>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.12em] text-gold-dark text-right leading-snug max-w-[140px]">
                    {item.piece}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 2. OUR STORY */}
      <section
        id="about-story-section"
        aria-label="Our story"
        className="py-20 md:py-28 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 scroll-mt-20"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative aspect-[4/3] overflow-hidden bg-sand border border-obsidian/10">
            <img
              src={heritageImage}
              alt="Mojisola Ajayi, Creative Director of MOJLUXURY"
              loading="lazy"
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="space-y-6">
            <span className="text-[11px] text-gold-dark uppercase tracking-[0.24em] font-medium block">
              Our House
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-obsidian leading-tight">
              Crafted in Lagos for the Modern Wardrobe
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              Founded in Victoria Island by Creative Director Mojisola Ajayi, MOJLUXURY creates enduring ready-to-wear and bespoke womenswear. Every piece pairs refined silhouettes with breathable natural fabrics&mdash;silk, linen, cotton poplin, and structured wool blends&mdash;chosen to feel effortless from Lagos to London.
            </p>
            <div className="border-l-2 border-gold pl-5 py-1">
              <p className="font-serif italic text-base text-obsidian/90">
                &ldquo;True luxury is quiet, unhurried, and tailored to the woman wearing it.&rdquo;
              </p>
              <span className="block text-[11px] uppercase tracking-[0.18em] text-muted mt-2">
                Mojisola Ajayi &bull; Founder &amp; Creative Director
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SHIPPING & RETURNS (Single source of truth) */}
      <section
        id="shipping-returns-section"
        aria-label="Shipping and returns policy"
        className="py-20 md:py-24 bg-sand/40 border-y border-obsidian/10 scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-[11px] text-gold-dark uppercase tracking-[0.24em] font-medium block mb-2">
              Delivery &amp; Care
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-normal text-obsidian">
              Shipping &amp; Returns
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Shipping Rates Table */}
            <div className="lg:col-span-7 bg-ivory border border-obsidian/10 p-6 sm:p-8">
              <div className="flex items-center gap-3 pb-4 mb-5 border-b border-obsidian/10">
                <Truck size={18} className="text-gold-dark" />
                <h3 className="font-serif text-xl text-obsidian font-normal">Delivery Rates &amp; Timelines</h3>
              </div>
              <div className="divide-y divide-obsidian/10">
                {SHIPPING_OPTIONS.map((opt) => (
                  <div key={opt.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                    <div>
                      <span className="block text-sm font-medium text-obsidian">{opt.label}</span>
                      <span className="block text-xs text-muted">{opt.eta}</span>
                    </div>
                    <div className="sm:text-right">
                      <span className="text-sm font-medium text-obsidian">
                        {opt.priceNgn === 0 ? 'Complimentary' : formatPrice(opt.priceNgn, currency)}
                      </span>
                      {opt.freeAboveThreshold && (
                        <span className="block text-[10px] uppercase tracking-[0.14em] text-gold-dark">
                          Free over {formatPrice(150000, currency)}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-5 pt-4 border-t border-obsidian/10 text-xs text-muted leading-relaxed">
                International customs duties, import tariffs, and local taxes (if applicable) are determined by the destination country&rsquo;s customs authority and are the responsibility of the recipient.
              </p>
            </div>

            {/* Returns Policy */}
            <div className="lg:col-span-5 bg-ivory border border-obsidian/10 p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3 pb-4 border-b border-obsidian/10">
                <RotateCcw size={18} className="text-gold-dark" />
                <h3 className="font-serif text-xl text-obsidian font-normal">Returns &amp; Alterations</h3>
              </div>
              <ul className="space-y-4 text-sm text-muted leading-relaxed">
                <li>
                  <strong className="text-obsidian font-medium block mb-0.5">Ready-to-Wear Returns</strong>
                  Standard-size items may be returned or exchanged within 7 days of delivery if unworn with original tags attached.
                </li>
                <li>
                  <strong className="text-obsidian font-medium block mb-0.5">Bespoke Pieces</strong>
                  Because bespoke garments are individually cut to your measurements, they are final sale and non-refundable.
                </li>
                <li>
                  <strong className="text-obsidian font-medium block mb-0.5">Complimentary Alterations</strong>
                  If your bespoke piece requires a minor fit refinement, we provide free alterations at our Lagos showroom.
                </li>
              </ul>
              <p className="pt-4 border-t border-obsidian/10 text-xs text-muted">
                To start a return, email{' '}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="text-obsidian underline underline-offset-4 hover:text-gold-dark">
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQS */}
      <section
        id="faqs-section"
        aria-label="Frequently asked questions"
        className="py-20 md:py-24 max-w-3xl mx-auto px-5 sm:px-6 lg:px-8 scroll-mt-20"
      >
        <div className="text-center mb-12">
          <span className="text-[11px] text-gold-dark uppercase tracking-[0.24em] font-medium block mb-2">
            Client Care
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-normal text-obsidian">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-obsidian/10 border-y border-obsidian/10">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 min-h-[56px] text-left flex items-center justify-between gap-4 text-sm sm:text-base font-medium text-obsidian hover:text-gold-dark transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <span className="text-gold-dark shrink-0">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-sm text-muted leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. SHOWROOM & CONTACT (Clean 2-column balanced layout, zero overlap) */}
      <section
        id="contact-section"
        aria-label="Showroom and contact"
        className="py-20 md:py-24 bg-sand/40 border-t border-obsidian/10 scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-[11px] text-gold-dark uppercase tracking-[0.24em] font-medium block mb-2">
              Victoria Island, Lagos
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-normal text-obsidian">
              Showroom &amp; Client Inquiries
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Inquiry Form */}
            <div className="lg:col-span-7 bg-ivory border border-obsidian/10 p-6 sm:p-8">
              <h3 className="font-serif text-xl text-obsidian font-normal pb-4 mb-6 border-b border-obsidian/10">
                Send an Inquiry
              </h3>

              {formSubmitted ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-12 h-12 mx-auto rounded-full bg-sand flex items-center justify-center text-gold-dark border border-obsidian/10">
                    <Check size={22} />
                  </div>
                  <h4 className="font-serif text-xl text-obsidian">Message Received</h4>
                  <p className="text-sm text-muted max-w-xs mx-auto leading-relaxed">
                    Thank you for writing to MOJLUXURY. Our concierge team will respond within 2 business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-[10px] font-semibold text-muted uppercase tracking-[0.16em] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Adesua Balogun"
                        className="w-full bg-white border border-obsidian/15 px-3.5 py-3 text-sm text-obsidian focus:outline-none focus:border-gold"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-[10px] font-semibold text-muted uppercase tracking-[0.16em] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full bg-white border border-obsidian/15 px-3.5 py-3 text-sm text-obsidian focus:outline-none focus:border-gold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-phone" className="block text-[10px] font-semibold text-muted uppercase tracking-[0.16em] mb-1.5">
                        WhatsApp / Phone *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+234 803 000 0000"
                        className="w-full bg-white border border-obsidian/15 px-3.5 py-3 text-sm text-obsidian focus:outline-none focus:border-gold"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-subject" className="block text-[10px] font-semibold text-muted uppercase tracking-[0.16em] mb-1.5">
                        Subject
                      </label>
                      <select
                        id="contact-subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full bg-white border border-obsidian/15 px-3.5 py-3 text-sm text-obsidian focus:outline-none focus:border-gold cursor-pointer"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Bespoke Fitting Appointment">Book Showroom Fitting</option>
                        <option value="Order Support">Order Support &amp; Tracking</option>
                        <option value="Measurement Update">Measurement Update</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-[10px] font-semibold text-muted uppercase tracking-[0.16em] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share your event date, preferred piece, or sizing question..."
                      className="w-full bg-white border border-obsidian/15 px-3.5 py-3 text-sm text-obsidian focus:outline-none focus:border-gold resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[48px] bg-obsidian hover:bg-charcoal text-ivory text-xs font-medium uppercase tracking-[0.2em] transition-colors cursor-pointer"
                  >
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>

            {/* Showroom Details & Map */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-ivory border border-obsidian/10 p-6 sm:p-8 space-y-5">
                <div>
                  <span className="text-[10px] text-gold-dark uppercase tracking-[0.2em] font-semibold block mb-1">
                    Flagship Showroom
                  </span>
                  <h3 className="font-serif text-xl text-obsidian font-normal">Lagos Atelier</h3>
                </div>

                <div className="space-y-3.5 text-sm text-muted">
                  <div className="flex items-start gap-3">
                    <MapPin size={17} className="text-gold-dark shrink-0 mt-0.5" />
                    <p>Suite 12, Landmark Heritage Tower, Water Corporation Drive, Victoria Island, Lagos.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock size={17} className="text-gold-dark shrink-0 mt-0.5" />
                    <p>Tuesday – Saturday: 10:00 AM – 6:00 PM<br />Sunday: By Appointment Only</p>
                  </div>
                </div>

                <div className="bg-sand/65 border border-obsidian/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-gold-dark font-semibold">
                      Private Fittings Welcome
                    </span>
                    <span className="block text-xs text-muted mt-0.5">
                      6.4304° N, 3.4244° E &bull; Victoria Island
                    </span>
                  </div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Landmark+Towers+Water+Corporation+Drive+Victoria+Island+Lagos"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[42px] inline-flex items-center justify-center px-5 border border-obsidian/20 bg-ivory hover:bg-obsidian hover:text-ivory text-obsidian text-[10px] font-medium uppercase tracking-[0.16em] transition-colors shrink-0"
                  >
                    Open in Maps
                  </a>
                </div>
              </div>

              <div className="bg-obsidian text-ivory p-6 sm:p-8 space-y-4">
                <span className="text-[10px] text-gold uppercase tracking-[0.2em] font-semibold block">
                  Direct Concierge
                </span>
                <p className="text-sm text-ivory/80 leading-relaxed">
                  Need styling advice, sizing help, or express delivery? Speak directly with our Lagos team on WhatsApp.
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 bg-ivory text-obsidian hover:bg-sand text-xs font-medium uppercase tracking-[0.18em] transition-colors"
                >
                  <MessageCircle size={15} />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PRIVACY & TERMS */}
      <section id="privacy-terms-section" className="py-8 bg-ivory border-t border-obsidian/10 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <button
            type="button"
            onClick={() => setOpenPrivacy(!openPrivacy)}
            aria-expanded={openPrivacy}
            className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-muted hover:text-obsidian border border-obsidian/15 bg-white px-6 py-3 rounded-full transition-colors cursor-pointer"
          >
            <span>Privacy Policy &amp; Payment Terms</span>
            {openPrivacy ? <Minus size={14} /> : <Plus size={14} />}
          </button>

          <AnimatePresence initial={false}>
            {openPrivacy && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="text-left mt-6 p-6 sm:p-8 bg-white border border-obsidian/10 text-xs text-muted leading-relaxed space-y-4">
                  <p>
                    <strong className="text-obsidian">Payments:</strong> All card, bank transfer, and USSD transactions are processed securely via Paystack. MOJLUXURY never stores your card information.
                  </p>
                  <p>
                    <strong className="text-obsidian">Bespoke Measurements:</strong> Measurements submitted at checkout are stored solely to tailor your garments and facilitate future orders. Request deletion anytime via{' '}
                    <a href={`mailto:${SUPPORT_EMAIL}`} className="underline text-obsidian">
                      {SUPPORT_EMAIL}
                    </a>
                    .
                  </p>
                  <p>
                    <strong className="text-obsidian">International Duties:</strong> Destination customs fees and VAT charges are the responsibility of the recipient.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}

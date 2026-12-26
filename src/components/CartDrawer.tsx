import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, Trash2, ShieldCheck, ArrowLeft, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';
import { CurrencyCode, formatPrice } from '../utils/currency';
import {
  SHIPPING_OPTIONS,
  ShippingOptionId,
  FREE_LAGOS_SHIPPING_THRESHOLD,
  calculateShippingFee,
} from '../utils/storeConfig';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  currency: CurrencyCode;
  onUpdateQuantity: (productId: string, size?: string, isBespoke?: boolean, delta?: number) => void;
  onRemoveItem: (productId: string, size?: string, isBespoke?: boolean) => void;
  onCheckoutSuccess: (reference: string, totalAmountNgn: number) => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  currency,
  onUpdateQuantity,
  onRemoveItem,
  onCheckoutSuccess,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout'>('bag');
  const [shippingOptionId, setShippingOptionId] = useState<ShippingOptionId>('lagos_standard');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paystackLoaded, setPaystackLoaded] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingFee = cartItems.length > 0 ? calculateShippingFee(shippingOptionId, subtotal) : 0;
  const total = subtotal + shippingFee;
  const amountToFreeLagos = Math.max(0, FREE_LAGOS_SHIPPING_THRESHOLD - subtotal);
  const freeLagosProgress = Math.min(100, (subtotal / FREE_LAGOS_SHIPPING_THRESHOLD) * 100);
  const totalItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    if (!isOpen) {
      setStep('bag');
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (cartItems.length === 0 && step === 'checkout') {
      setStep('bag');
    }
  }, [cartItems.length, step]);

  useEffect(() => {
    if ((window as any).PaystackPop) {
      setPaystackLoaded(true);
      return;
    }
    const existingScript = document.querySelector('script[src="https://js.paystack.co/v1/inline.js"]');
    if (existingScript) {
      existingScript.addEventListener('load', () => setPaystackLoaded(true));
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://js.paystack.co/v1/inline.js';
    script.async = true;
    script.onload = () => setPaystackLoaded(true);
    document.body.appendChild(script);
  }, []);

  const handlePaystackPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0 || isProcessing) return;

    if (!name.trim() || !email.trim() || !phone.trim() || (shippingOptionId !== 'pickup' && !address.trim())) {
      alert('Please complete all required delivery details.');
      return;
    }

    if (!paystackLoaded || !(window as any).PaystackPop) {
      alert('Payment gateway is still loading. Please try again in a moment.');
      return;
    }

    setIsProcessing(true);

    const handler = (window as any).PaystackPop.setup({
      key: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || 'pk_test_d3c1db17fcf79f323c9a6237072551a37c9a625a',
      email: email.trim(),
      amount: Math.round(total * 100), // Paystack expects kobo
      currency: 'NGN',
      ref: 'MOJ-' + Math.floor(Math.random() * 1000000000 + 1),
      metadata: {
        custom_fields: [
          { display_name: 'Customer Name', variable_name: 'customer_name', value: name.trim() },
          { display_name: 'Phone', variable_name: 'phone', value: phone.trim() },
          { display_name: 'Shipping Method', variable_name: 'shipping_method', value: shippingOptionId },
          { display_name: 'Delivery Address', variable_name: 'address', value: shippingOptionId === 'pickup' ? 'Victoria Island Showroom Pick-Up' : address.trim() },
        ],
      },
      callback: (response: any) => {
        setIsProcessing(false);
        onCheckoutSuccess(response.reference, total);
      },
      onClose: () => {
        setIsProcessing(false);
      },
    });

    handler.openIframe();
  };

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
            aria-label={step === 'bag' ? 'Shopping bag' : 'Checkout'}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 h-full w-full sm:w-[460px] bg-ivory z-[55] shadow-2xl flex flex-col border-l border-obsidian/10"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-obsidian/10 flex justify-between items-center bg-sand/60 shrink-0">
              <div className="flex items-center gap-2.5">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => setStep('bag')}
                    aria-label="Back to shopping bag"
                    className="min-w-[40px] min-h-[40px] -ml-2 flex items-center justify-center rounded-full hover:bg-obsidian/5 text-obsidian cursor-pointer"
                  >
                    <ArrowLeft size={18} />
                  </button>
                )}
                <h2 className="font-serif text-xl text-obsidian">
                  {step === 'bag' ? `Shopping Bag (${totalItemCount})` : 'Delivery & Checkout'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shopping bag"
                className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-full hover:bg-obsidian/5 text-muted hover:text-obsidian transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {step === 'bag' ? (
              <>
                {/* Free Lagos Shipping Progress */}
                {cartItems.length > 0 && (
                  <div className="px-5 py-3 bg-white border-b border-obsidian/10 shrink-0">
                    <p className="text-[11px] text-obsidian/85 mb-2">
                      {amountToFreeLagos === 0 ? (
                        <>You have unlocked <strong>complimentary Lagos Standard delivery</strong>.</>
                      ) : (
                        <>Add <strong>{formatPrice(amountToFreeLagos, currency)}</strong> for complimentary Lagos Standard delivery.</>
                      )}
                    </p>
                    <div className="h-1 bg-sand overflow-hidden">
                      <div
                        className="h-full bg-gold-dark transition-all duration-300"
                        style={{ width: `${freeLagosProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Bag Items List */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                  {cartItems.length === 0 ? (
                    <div className="h-full min-h-[320px] flex flex-col items-center justify-center text-center space-y-4">
                      <ShoppingBag size={42} strokeWidth={1.2} className="text-muted/60" />
                      <div className="space-y-1">
                        <p className="font-serif text-xl text-obsidian">Your bag is empty</p>
                        <p className="text-xs text-muted max-w-[240px]">
                          Explore our ready-to-wear essentials and complimentary bespoke pieces.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={onClose}
                        className="mt-2 min-h-[46px] px-7 bg-obsidian hover:bg-charcoal text-ivory text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
                      >
                        Browse Collection
                      </button>
                    </div>
                  ) : (
                    cartItems.map((item, index) => {
                      const isBespoke = !!item.bespokeMeasurements;
                      const m = item.bespokeMeasurements;
                      return (
                        <div
                          key={`${item.product.id}-${item.selectedSize || 'bespoke'}-${index}`}
                          className="flex gap-3.5 p-3 bg-white border border-obsidian/10"
                        >
                          <div className="w-20 aspect-[3/4] bg-sand overflow-hidden shrink-0">
                            <img
                              src={item.product.imageUrl}
                              alt={item.product.name}
                              className="w-full h-full object-cover object-top"
                            />
                          </div>

                          <div className="flex-1 min-w-0 flex flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <h3 className="font-serif text-sm text-obsidian leading-snug line-clamp-2">
                                  {item.product.name}
                                </h3>
                                <button
                                  type="button"
                                  onClick={() => onRemoveItem(item.product.id, item.selectedSize, isBespoke)}
                                  aria-label={`Remove ${item.product.name} from bag`}
                                  className="min-w-[36px] min-h-[36px] -mt-1 -mr-1 flex items-center justify-center text-muted hover:text-red-700 transition-colors cursor-pointer shrink-0"
                                >
                                  <Trash2 size={15} />
                                </button>
                              </div>

                              {isBespoke && m ? (
                                <div className="mt-1.5 space-y-1">
                                  <span className="inline-block text-[9px] uppercase tracking-[0.14em] bg-sand text-gold-dark font-semibold px-2 py-0.5">
                                    Complimentary Bespoke Fit
                                  </span>
                                  <p className="text-[11px] text-muted leading-snug">
                                    {[
                                      m.height ? `Ht: ${m.height}` : '',
                                      m.bust ? `B: ${m.bust}` : '',
                                      `W: ${m.waist}`,
                                      `H: ${m.hips}`,
                                      m.inseam ? `Inseam: ${m.inseam}` : '',
                                    ]
                                      .filter(Boolean)
                                      .join(' • ')}
                                  </p>
                                </div>
                              ) : (
                                <span className="inline-block mt-1.5 text-[10px] uppercase tracking-[0.14em] text-muted bg-sand/70 px-2 py-0.5">
                                  Size: {item.selectedSize}
                                </span>
                              )}
                            </div>

                            <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-obsidian/5">
                              <span className="text-sm font-medium text-obsidian">
                                {formatPrice(item.product.price * item.quantity, currency)}
                              </span>
                              <div className="flex items-center border border-obsidian/15 bg-ivory">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, isBespoke, -1)}
                                  aria-label={`Decrease quantity of ${item.product.name}`}
                                  className="min-w-[36px] min-h-[36px] flex items-center justify-center text-obsidian hover:bg-sand transition-colors cursor-pointer"
                                >
                                  <Minus size={12} />
                                </button>
                                <span className="text-xs font-medium w-7 text-center text-obsidian">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, isBespoke, 1)}
                                  aria-label={`Increase quantity of ${item.product.name}`}
                                  className="min-w-[36px] min-h-[36px] flex items-center justify-center text-obsidian hover:bg-sand transition-colors cursor-pointer"
                                >
                                  <Plus size={12} />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Bag Footer */}
                {cartItems.length > 0 && (
                  <div className="p-5 border-t border-obsidian/10 bg-white space-y-4 shrink-0">
                    <div className="space-y-1.5 text-sm">
                      <div className="flex justify-between text-obsidian">
                        <span className="uppercase tracking-[0.16em] text-xs font-medium">Subtotal</span>
                        <span className="font-medium">{formatPrice(subtotal, currency)}</span>
                      </div>
                      <p className="text-[11px] text-muted">
                        Shipping options calculated in the next step.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep('checkout')}
                      className="w-full min-h-[50px] bg-obsidian hover:bg-charcoal text-ivory text-xs font-medium uppercase tracking-[0.2em] transition-colors cursor-pointer"
                    >
                      Proceed to Checkout &rarr;
                    </button>
                  </div>
                )}
              </>
            ) : (
              /* STEP 2: CHECKOUT FORM (Full scrollable space, no hidden inputs) */
              <form onSubmit={handlePaystackPayment} className="flex-1 flex flex-col min-h-0">
                <div className="flex-1 overflow-y-auto p-5 space-y-6">
                  {/* Contact & Delivery Details */}
                  <div className="space-y-3.5">
                    <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                      1. Contact Details
                    </h3>
                    <div>
                      <label htmlFor="chk-name" className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted mb-1">
                        Full Name *
                      </label>
                      <input
                        id="chk-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Funmi Adesua"
                        className="w-full bg-white border border-obsidian/15 px-3.5 py-3 text-sm text-obsidian focus:outline-none focus:border-gold"
                      />
                    </div>
                    <div>
                      <label htmlFor="chk-email" className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted mb-1">
                        Email Address *
                      </label>
                      <input
                        id="chk-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="funmi@example.com"
                        className="w-full bg-white border border-obsidian/15 px-3.5 py-3 text-sm text-obsidian focus:outline-none focus:border-gold"
                      />
                    </div>
                    <div>
                      <label htmlFor="chk-phone" className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="chk-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+234 803 123 4567"
                        className="w-full bg-white border border-obsidian/15 px-3.5 py-3 text-sm text-obsidian focus:outline-none focus:border-gold"
                      />
                    </div>
                  </div>

                  {/* Shipping Method */}
                  <div className="space-y-2.5 pt-4 border-t border-obsidian/10">
                    <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                      2. Delivery Method
                    </h3>
                    <div className="space-y-2">
                      {SHIPPING_OPTIONS.map((opt) => {
                        const fee = calculateShippingFee(opt.id, subtotal);
                        const selected = shippingOptionId === opt.id;
                        return (
                          <label
                            key={opt.id}
                            className={`flex items-start gap-3 p-3 border cursor-pointer transition-colors ${
                              selected ? 'border-obsidian bg-white' : 'border-obsidian/10 bg-ivory hover:border-obsidian/30'
                            }`}
                          >
                            <input
                              type="radio"
                              name="shippingOption"
                              value={opt.id}
                              checked={selected}
                              onChange={() => setShippingOptionId(opt.id)}
                              className="mt-1 accent-[#14110F]"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex justify-between gap-2 text-xs font-medium text-obsidian">
                                <span>{opt.label}</span>
                                <span className="shrink-0">
                                  {fee === 0 ? 'Free' : formatPrice(fee, currency)}
                                </span>
                              </div>
                              <span className="block text-[11px] text-muted mt-0.5">{opt.eta}</span>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Address Field (hidden for showroom pick-up) */}
                  {shippingOptionId !== 'pickup' && (
                    <div className="space-y-1.5 pt-2">
                      <label htmlFor="chk-address" className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                        Delivery Address *
                      </label>
                      <textarea
                        id="chk-address"
                        rows={2}
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Street Address, City, State, Country"
                        className="w-full bg-white border border-obsidian/15 px-3.5 py-2.5 text-sm text-obsidian focus:outline-none focus:border-gold resize-none"
                      />
                    </div>
                  )}

                  {/* Summary Breakdown */}
                  <div className="bg-sand/60 border border-obsidian/10 p-4 space-y-2 text-xs">
                    <div className="flex justify-between text-muted">
                      <span>Subtotal ({totalItemCount} {totalItemCount === 1 ? 'item' : 'items'})</span>
                      <span>{formatPrice(subtotal, currency)}</span>
                    </div>
                    <div className="flex justify-between text-muted">
                      <span>Shipping</span>
                      <span>{shippingFee === 0 ? 'Free' : formatPrice(shippingFee, currency)}</span>
                    </div>
                    <div className="flex justify-between text-sm font-semibold text-obsidian pt-2 border-t border-obsidian/10">
                      <span>Total</span>
                      <span>{formatPrice(total, currency)}</span>
                    </div>
                    {currency !== 'NGN' && (
                      <p className="text-[10px] text-muted pt-1">
                        Processed in NGN (&#8358;{Math.round(total).toLocaleString('en-NG')}) via Paystack.
                      </p>
                    )}
                  </div>
                </div>

                {/* Sticky Pay Button */}
                <div className="p-5 border-t border-obsidian/10 bg-white space-y-3 shrink-0">
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className={`w-full min-h-[50px] text-ivory text-xs font-medium uppercase tracking-[0.2em] transition-colors ${
                      isProcessing ? 'bg-muted cursor-not-allowed' : 'bg-obsidian hover:bg-charcoal cursor-pointer'
                    }`}
                  >
                    {isProcessing ? 'Opening Paystack...' : `Pay ${formatPrice(total, currency)}`}
                  </button>
                  <p className="flex items-center justify-center gap-1.5 text-[10px] text-muted uppercase tracking-[0.14em]">
                    <ShieldCheck size={14} className="text-gold-dark" />
                    Encrypted Checkout via Paystack
                  </p>
                </div>
              </form>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

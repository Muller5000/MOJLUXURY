import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import { CurrencyCode, formatPrice } from '../utils/currency';

interface OrderSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  reference: string;
  amount: number;
  currency: CurrencyCode;
  onTrackClick: (reference: string) => void;
}

export function OrderSuccessModal({
  isOpen,
  onClose,
  reference,
  amount,
  currency,
  onTrackClick,
}: OrderSuccessModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[65] flex items-center justify-center p-4">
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
        aria-label="Order confirmed"
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        className="relative z-10 w-full max-w-lg bg-ivory rounded-2xl shadow-2xl border border-obsidian/10 p-6 sm:p-8 text-center"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close confirmation"
          className="absolute top-3 right-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-sand text-muted hover:text-obsidian cursor-pointer"
        >
          <X size={20} />
        </button>

        <div className="w-14 h-14 mx-auto rounded-full bg-sand border border-gold/40 flex items-center justify-center mb-5 text-gold-dark">
          <Check size={28} />
        </div>

        <span className="text-[10px] uppercase tracking-[0.22em] text-gold-dark font-semibold block mb-1">
          Payment Confirmed
        </span>
        <h3 className="font-serif text-2xl sm:text-3xl text-obsidian mb-2">
          Thank You for Your Order
        </h3>
        <p className="text-sm text-muted leading-relaxed mb-6">
          Your order has been received by our Victoria Island atelier. You can follow its progress anytime using the reference below.
        </p>

        <div className="bg-white border border-obsidian/10 p-4 text-xs space-y-2.5 text-left mb-7">
          <div className="flex justify-between gap-2">
            <span className="text-muted">Order Reference</span>
            <span className="font-mono font-semibold text-obsidian">{reference}</span>
          </div>
          <div className="flex justify-between gap-2 pt-2 border-t border-obsidian/10">
            <span className="text-muted">Total Paid</span>
            <span className="font-semibold text-obsidian">{formatPrice(amount, currency)}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => onTrackClick(reference)}
            className="flex-1 min-h-[48px] bg-obsidian hover:bg-charcoal text-ivory text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
          >
            Track Order
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 min-h-[48px] border border-obsidian/20 hover:bg-sand text-obsidian text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>
      </motion.div>
    </div>
  );
}

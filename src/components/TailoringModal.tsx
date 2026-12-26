import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { X, Scissors } from 'lucide-react';
import { Product, CustomMeasurements } from '../types';

interface TailoringModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product;
  onAddBespokeToCart: (product: Product, size: undefined, measurements: CustomMeasurements) => void;
}

export function TailoringModal({ isOpen, onClose, product, onAddBespokeToCart }: TailoringModalProps) {
  const isBottom =
    product.garmentType === 'bottom' ||
    /trouser|pant|denim|skirt|short/i.test(product.name);

  const [formData, setFormData] = useState<CustomMeasurements>({
    height: '',
    bust: '',
    waist: '',
    hips: '',
    inseam: '',
    sleeveLength: '',
    hemLength: '',
    notes: '',
  });

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned: CustomMeasurements = isBottom
      ? {
          height: formData.height,
          waist: formData.waist,
          hips: formData.hips,
          inseam: formData.inseam,
          notes: formData.notes,
        }
      : {
          height: formData.height,
          bust: formData.bust,
          waist: formData.waist,
          hips: formData.hips,
          sleeveLength: formData.sleeveLength,
          hemLength: formData.hemLength,
          notes: formData.notes,
        };
    onAddBespokeToCart(product, undefined, cleaned);
    onClose();
  };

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
        aria-label="Bespoke custom tailoring measurements"
        initial={{ opacity: 0, scale: 0.97, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 16 }}
        className="relative bg-ivory w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden border border-obsidian/10 max-h-[90vh] flex flex-col z-10"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-obsidian/10 flex justify-between items-center bg-sand/60">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] text-gold-dark uppercase tracking-[0.2em] font-semibold">
              <Scissors size={12} /> Complimentary Bespoke Fit
            </span>
            <h3 className="font-serif text-xl sm:text-2xl text-obsidian mt-1">{product.name}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bespoke tailoring form"
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-full hover:bg-obsidian/5 text-muted hover:text-obsidian transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5">
          <div className="bg-sand/60 border border-obsidian/10 rounded-xl p-4 text-xs text-obsidian/85 leading-relaxed">
            <strong>Tailored at Zero Extra Fee:</strong> Share your measurements in inches or centimetres for our Victoria Island master tailors.
            {isBottom
              ? ' Showing trouser & lower-body measurements for this piece.'
              : ' Bespoke orders typically complete in 7–10 business days.'}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="bespoke-height" className="block text-[10px] font-semibold text-muted uppercase tracking-[0.16em] mb-1.5">
                Height *
              </label>
              <input
                id="bespoke-height"
                type="text"
                name="height"
                value={formData.height}
                onChange={handleChange}
                placeholder="e.g. 5ft 6in or 168cm"
                className="w-full bg-white border border-obsidian/15 rounded-lg px-3.5 py-3 text-sm text-obsidian focus:outline-none focus:border-gold transition-colors"
                required
              />
            </div>

            {!isBottom && (
              <div>
                <label htmlFor="bespoke-bust" className="block text-[10px] font-semibold text-muted uppercase tracking-[0.16em] mb-1.5">
                  Bust *
                </label>
                <input
                  id="bespoke-bust"
                  type="text"
                  name="bust"
                  value={formData.bust || ''}
                  onChange={handleChange}
                  placeholder="e.g. 36 in"
                  className="w-full bg-white border border-obsidian/15 rounded-lg px-3.5 py-3 text-sm text-obsidian focus:outline-none focus:border-gold transition-colors"
                  required
                />
              </div>
            )}

            <div>
              <label htmlFor="bespoke-waist" className="block text-[10px] font-semibold text-muted uppercase tracking-[0.16em] mb-1.5">
                Waist *
              </label>
              <input
                id="bespoke-waist"
                type="text"
                name="waist"
                value={formData.waist}
                onChange={handleChange}
                placeholder="e.g. 28 in"
                className="w-full bg-white border border-obsidian/15 rounded-lg px-3.5 py-3 text-sm text-obsidian focus:outline-none focus:border-gold transition-colors"
                required
              />
            </div>

            <div>
              <label htmlFor="bespoke-hips" className="block text-[10px] font-semibold text-muted uppercase tracking-[0.16em] mb-1.5">
                Hips *
              </label>
              <input
                id="bespoke-hips"
                type="text"
                name="hips"
                value={formData.hips}
                onChange={handleChange}
                placeholder="e.g. 40 in"
                className="w-full bg-white border border-obsidian/15 rounded-lg px-3.5 py-3 text-sm text-obsidian focus:outline-none focus:border-gold transition-colors"
                required
              />
            </div>

            {isBottom ? (
              <div className="sm:col-span-2">
                <label htmlFor="bespoke-inseam" className="block text-[10px] font-semibold text-muted uppercase tracking-[0.16em] mb-1.5">
                  Inseam / Trouser Length (optional)
                </label>
                <input
                  id="bespoke-inseam"
                  type="text"
                  name="inseam"
                  value={formData.inseam || ''}
                  onChange={handleChange}
                  placeholder="e.g. 31 in inseam or 42 in full length"
                  className="w-full bg-white border border-obsidian/15 rounded-lg px-3.5 py-3 text-sm text-obsidian focus:outline-none focus:border-gold transition-colors"
                />
              </div>
            ) : (
              <>
                <div>
                  <label htmlFor="bespoke-sleeve" className="block text-[10px] font-semibold text-muted uppercase tracking-[0.16em] mb-1.5">
                    Sleeve Length (optional)
                  </label>
                  <input
                    id="bespoke-sleeve"
                    type="text"
                    name="sleeveLength"
                    value={formData.sleeveLength || ''}
                    onChange={handleChange}
                    placeholder="e.g. 22 in"
                    className="w-full bg-white border border-obsidian/15 rounded-lg px-3.5 py-3 text-sm text-obsidian focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="bespoke-hem" className="block text-[10px] font-semibold text-muted uppercase tracking-[0.16em] mb-1.5">
                    Total Length (optional)
                  </label>
                  <input
                    id="bespoke-hem"
                    type="text"
                    name="hemLength"
                    value={formData.hemLength || ''}
                    onChange={handleChange}
                    placeholder="e.g. 58 in"
                    className="w-full bg-white border border-obsidian/15 rounded-lg px-3.5 py-3 text-sm text-obsidian focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
              </>
            )}
          </div>

          <div>
            <label htmlFor="bespoke-notes" className="block text-[10px] font-semibold text-muted uppercase tracking-[0.16em] mb-1.5">
              Style &amp; Fit Notes (optional)
            </label>
            <textarea
              id="bespoke-notes"
              name="notes"
              value={formData.notes || ''}
              onChange={handleChange}
              placeholder={
                isBottom
                  ? 'e.g. Prefer extra hem allowance for heels or relaxed hip fit'
                  : 'e.g. Slightly higher neckline or extra sleeve room'
              }
              rows={3}
              className="w-full bg-white border border-obsidian/15 rounded-lg px-3.5 py-3 text-sm text-obsidian focus:outline-none focus:border-gold transition-colors resize-none"
            />
          </div>

          <div className="pt-4 border-t border-obsidian/10 flex flex-col-reverse sm:flex-row gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 min-h-[48px] border border-obsidian/20 hover:bg-sand text-obsidian font-medium uppercase tracking-[0.16em] text-xs transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 min-h-[48px] bg-obsidian hover:bg-charcoal text-ivory font-medium uppercase tracking-[0.16em] text-xs transition-colors cursor-pointer"
            >
              Add Custom Fit to Bag
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { X, Scissors } from 'lucide-react';

interface SizingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const sizingData = [
  { uk: 'UK 6', us: 'US 2', bust: '31.5" / 80cm', waist: '24" / 61cm', hips: '34" / 86cm' },
  { uk: 'UK 8', us: 'US 4', bust: '32.5" / 83cm', waist: '25" / 63cm', hips: '35" / 89cm' },
  { uk: 'UK 10', us: 'US 6', bust: '34" / 86cm', waist: '27" / 68cm', hips: '37" / 94cm' },
  { uk: 'UK 12', us: 'US 8', bust: '36" / 91cm', waist: '29" / 74cm', hips: '39" / 99cm' },
  { uk: 'UK 14', us: 'US 10', bust: '38" / 96cm', waist: '31" / 79cm', hips: '41" / 104cm' },
  { uk: 'UK 16', us: 'US 12', bust: '40" / 101cm', waist: '33" / 84cm', hips: '43" / 109cm' },
  { uk: 'UK 18', us: 'US 14', bust: '42" / 106cm', waist: '35" / 89cm', hips: '45" / 114cm' },
  { uk: 'UK 20', us: 'US 16', bust: '44" / 112cm', waist: '37" / 94cm', hips: '47" / 119cm' },
  { uk: 'UK 22', us: 'US 18', bust: '46" / 117cm', waist: '39" / 99cm', hips: '49" / 124cm' },
  { uk: 'UK 24', us: 'US 20', bust: '48" / 122cm', waist: '41" / 104cm', hips: '51" / 129cm' },
];

export function SizingModal({ isOpen, onClose }: SizingModalProps) {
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
        aria-label="Inclusive Size Guide"
        initial={{ opacity: 0, scale: 0.97, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 16 }}
        className="relative bg-ivory w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden border border-obsidian/10 max-h-[90vh] flex flex-col z-10"
      >
        <div className="px-6 py-5 border-b border-obsidian/10 flex justify-between items-center bg-sand/60">
          <div>
            <span className="text-[10px] text-gold-dark uppercase tracking-[0.2em] font-semibold block">
              UK / US &amp; Metric Conversions
            </span>
            <h3 className="font-serif text-2xl text-obsidian mt-0.5">Inclusive Size Guide</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close size guide"
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-full hover:bg-obsidian/5 text-muted hover:text-obsidian transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          <div className="bg-sand/60 border border-obsidian/10 rounded-xl p-4 text-xs sm:text-sm text-obsidian/85 flex gap-3 leading-relaxed">
            <Scissors size={18} className="text-gold-dark shrink-0 mt-0.5" />
            <p>
              <strong>Between sizes?</strong> Every piece includes complimentary bespoke custom tailoring. Simply choose{' '}
              <em>Request Complimentary Bespoke Fit</em> inside any product view.
            </p>
          </div>

          <div className="overflow-x-auto border border-obsidian/10 rounded-xl bg-white">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-sand/70 text-muted uppercase text-[10px] tracking-[0.16em] border-b border-obsidian/10">
                  <th className="py-3 px-4 font-semibold">UK Size</th>
                  <th className="py-3 px-4 font-semibold">US Size</th>
                  <th className="py-3 px-4 font-semibold">Bust</th>
                  <th className="py-3 px-4 font-semibold">Waist</th>
                  <th className="py-3 px-4 font-semibold">Hips</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-obsidian/5">
                {sizingData.map((row) => (
                  <tr key={row.uk} className="hover:bg-sand/30 transition-colors">
                    <td className="py-3 px-4 font-medium text-obsidian">{row.uk}</td>
                    <td className="py-3 px-4 text-muted">{row.us}</td>
                    <td className="py-3 px-4 text-obsidian/85">{row.bust}</td>
                    <td className="py-3 px-4 text-obsidian/85">{row.waist}</td>
                    <td className="py-3 px-4 text-obsidian/85">{row.hips}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

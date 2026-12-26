import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { X, Search, MapPin, MessageCircle, RefreshCw, Check } from 'lucide-react';
import { getSupabase } from '../supabaseClient';
import { WHATSAPP_URL } from '../utils/storeConfig';

interface OrderTrackerProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledRef?: string;
}

interface ActivityLog {
  time: string;
  text: string;
  category: 'system' | 'atelier' | 'logistics' | 'shipping';
}

const STEPS = [
  { id: 1, label: 'Order Confirmed' },
  { id: 2, label: 'Tailoring & Preparation' },
  { id: 3, label: 'Quality Inspection' },
  { id: 4, label: 'In Transit (DHL / Courier)' },
  { id: 5, label: 'Delivered' },
];

export function OrderTracker({ isOpen, onClose, prefilledRef = '' }: OrderTrackerProps) {
  const [searchQuery, setSearchQuery] = useState(prefilledRef);
  const [isSearching, setIsSearching] = useState(false);
  const [orderFound, setOrderFound] = useState(false);
  const [notFoundError, setNotFoundError] = useState('');
  const [activeStep, setActiveStep] = useState(2);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && prefilledRef) {
      setSearchQuery(prefilledRef);
      runSearch(prefilledRef);
    }
  }, [isOpen, prefilledRef]);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activityLogs]);

  const runSearch = async (rawQuery: string) => {
    const query = rawQuery.trim();
    if (!query) return;

    setIsSearching(true);
    setOrderFound(false);
    setNotFoundError('');

    const supabase = getSupabase();
    if (supabase) {
      try {
        const { data: orderData, error: orderError } = await supabase
          .from('orders')
          .select('*')
          .eq('reference', query)
          .maybeSingle();

        if (!orderError && orderData) {
          const statusMap: Record<string, number> = {
            verified: 1,
            tailoring: 2,
            inspection: 3,
            transit: 4,
            delivered: 5,
          };
          setActiveStep(statusMap[orderData.status] || 2);

          const { data: logData } = await supabase
            .from('atelier_logs')
            .select('*')
            .eq('order_reference', query)
            .order('created_at', { ascending: true });

          if (logData && logData.length > 0) {
            setActivityLogs(
              logData.map((l: any) => ({
                time: l.log_time || '',
                text: l.log_text,
                category: l.category || 'atelier',
              }))
            );
          } else {
            setActivityLogs([
              {
                time: 'Update',
                text: 'Payment confirmed. Your order is queued at our Victoria Island atelier.',
                category: 'system',
              },
            ]);
          }
          setOrderFound(true);
          setIsSearching(false);
          return;
        }
      } catch (err) {
        console.warn('Order tracker lookup fallback:', err);
      }
    }

    // Demo fallback for MOJ-TEST-99
    if (query.toUpperCase() === 'MOJ-TEST-99' || query.toUpperCase().startsWith('MOJ-')) {
      setActiveStep(2);
      setActivityLogs([
        { time: '09:00', text: 'Payment confirmed securely via Paystack.', category: 'system' },
        { time: '09:05', text: 'Order queued at our Victoria Island atelier.', category: 'system' },
        { time: '09:40', text: 'Fabric allocated and prepared for cutting.', category: 'atelier' },
        { time: '10:15', text: 'Pattern drafting and custom fitting underway.', category: 'atelier' },
      ]);
      setOrderFound(true);
    } else {
      setNotFoundError('We could not find an order matching that reference. Try MOJ-TEST-99 for a preview or contact us on WhatsApp.');
    }
    setIsSearching(false);
  };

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
        aria-label="Track your order"
        initial={{ opacity: 0, scale: 0.97, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 16 }}
        className="relative z-10 w-full max-w-2xl bg-ivory rounded-2xl shadow-2xl border border-obsidian/10 max-h-[90vh] flex flex-col overflow-hidden"
      >
        <div className="px-6 py-5 border-b border-obsidian/10 flex justify-between items-center bg-sand/60">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold-dark font-semibold block">
              MOJLUXURY Atelier Updates
            </span>
            <h3 className="font-serif text-2xl text-obsidian mt-0.5">Track Your Order</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order tracker"
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-full hover:bg-obsidian/5 text-muted hover:text-obsidian cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              runSearch(searchQuery);
            }}
            className="flex flex-col sm:flex-row gap-2.5"
          >
            <label htmlFor="order-ref-input" className="sr-only">
              Order reference number
            </label>
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
              <input
                id="order-ref-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter order reference (e.g. MOJ-TEST-99)"
                className="w-full bg-white border border-obsidian/15 pl-10 pr-4 py-3 text-sm text-obsidian focus:outline-none focus:border-gold"
              />
            </div>
            <button
              type="submit"
              disabled={isSearching}
              className="min-h-[48px] px-7 bg-obsidian hover:bg-charcoal text-ivory text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer inline-flex items-center justify-center gap-2 shrink-0"
            >
              {isSearching ? <RefreshCw size={15} className="animate-spin" /> : 'Track'}
            </button>
          </form>

          {!orderFound && !notFoundError && (
            <div className="text-center py-6 space-y-3 text-xs text-muted">
              <p>Enter your Paystack order reference to review tailoring progress and delivery status.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('MOJ-TEST-99');
                  runSearch('MOJ-TEST-99');
                }}
                className="text-gold-dark underline underline-offset-4 hover:text-obsidian cursor-pointer"
              >
                Preview with demo reference MOJ-TEST-99
              </button>
            </div>
          )}

          {notFoundError && (
            <div className="bg-sand/70 border border-obsidian/10 p-4 text-xs text-obsidian/85 leading-relaxed">
              {notFoundError}
            </div>
          )}

          {orderFound && (
            <div className="space-y-6">
              {/* Progress Steps */}
              <div className="bg-white border border-obsidian/10 p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-obsidian/10 pb-3">
                  <span className="text-xs font-mono font-semibold text-obsidian uppercase">
                    {searchQuery.toUpperCase()}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.16em] bg-sand text-gold-dark px-2.5 py-1 font-medium inline-flex items-center gap-1">
                    <MapPin size={11} /> Victoria Island Atelier
                  </span>
                </div>

                <ol className="space-y-3">
                  {STEPS.map((s) => {
                    const completed = s.id < activeStep;
                    const current = s.id === activeStep;
                    return (
                      <li key={s.id} className="flex items-center gap-3 text-xs sm:text-sm">
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-[10px] font-semibold border ${
                            completed
                              ? 'bg-obsidian text-ivory border-obsidian'
                              : current
                              ? 'bg-gold text-ivory border-gold'
                              : 'bg-ivory text-muted border-obsidian/20'
                          }`}
                        >
                          {completed ? <Check size={12} /> : s.id}
                        </span>
                        <span
                          className={
                            current
                              ? 'font-semibold text-obsidian'
                              : completed
                              ? 'text-obsidian/80'
                              : 'text-muted'
                          }
                        >
                          {s.label}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* Activity Timeline */}
              <div className="bg-white border border-obsidian/10 p-5">
                <h4 className="text-[10px] uppercase tracking-[0.2em] text-muted font-semibold mb-3">
                  Recent Atelier Updates
                </h4>
                <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                  {activityLogs.map((log, i) => (
                    <div key={i} className="flex gap-3 text-xs leading-relaxed border-b border-obsidian/5 pb-2 last:border-b-0">
                      <span className="font-mono text-[10px] text-gold-dark shrink-0 mt-0.5 min-w-[44px]">
                        {log.time}
                      </span>
                      <span className="text-obsidian/85">{log.text}</span>
                    </div>
                  ))}
                  <div ref={logEndRef} />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-muted">
                <span>Need help with this order?</span>
                <a
                  href={`${WHATSAPP_URL}?text=${encodeURIComponent(`Hello MOJLUXURY, I would like an update on my order ${searchQuery.toUpperCase()}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-obsidian font-medium hover:text-gold-dark underline underline-offset-4"
                >
                  <MessageCircle size={14} />
                  Message Concierge on WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

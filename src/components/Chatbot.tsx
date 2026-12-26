import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '../utils/storeConfig';

interface Message {
  sender: 'bot' | 'user';
  text: string;
  showWhatsAppButton?: boolean;
}

interface ChatbotProps {
  hidden?: boolean;
}

const PROMPTS = [
  {
    id: 'sizing',
    label: 'Sizing & Bespoke Fit',
    response:
      'We carry UK 6 to UK 24 in ready-to-wear, and every piece includes complimentary bespoke tailoring. Open any product and choose "Request Complimentary Bespoke Fit" to share your measurements at no extra charge.',
  },
  {
    id: 'delivery',
    label: 'Shipping & Timelines',
    response:
      'Lagos Standard is ₦3,500 (1–2 days, complimentary over ₦150,000), Same-Day Express is ₦5,000 (orders before 12 PM), interstate Nigeria is ₦7,500 (3–5 days), and worldwide DHL Express is ₦45,000 (5–7 days). Showroom pick-up in Victoria Island is free.',
  },
  {
    id: 'showroom',
    label: 'Lagos Showroom',
    response:
      'Visit us at Suite 12, Landmark Heritage Tower, Water Corporation Drive, Victoria Island, Lagos. Open Tuesday–Saturday, 10 AM – 6 PM (Sunday by appointment).',
  },
  {
    id: 'whatsapp',
    label: 'Speak to a Stylist',
    response:
      'Our Victoria Island styling team would be delighted to assist you directly on WhatsApp.',
    showWhatsApp: true,
  },
];

export function Chatbot({ hidden = false }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: 'Welcome to MOJLUXURY. How can we help with sizing, bespoke tailoring, or delivery today?',
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (hidden && isOpen) {
      setIsOpen(false);
    }
  }, [hidden, isOpen]);

  const handlePromptClick = (label: string, response: string, showWhatsApp?: boolean) => {
    setMessages((prev) => [...prev, { sender: 'user', text: label }]);
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: response, showWhatsAppButton: showWhatsApp },
      ]);
    }, 350);
  };

  if (hidden) return null;

  return (
    <>
      {/* Concierge Floating Button (z-30 so drawers/modals always sit cleanly above) */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close styling concierge' : 'Open styling concierge'}
        className="fixed bottom-5 right-5 z-30 w-13 h-13 rounded-full bg-obsidian hover:bg-charcoal text-ivory shadow-[0_8px_28px_rgba(20,17,15,0.28)] border border-gold/40 flex items-center justify-center transition-colors cursor-pointer"
      >
        {isOpen ? <X size={20} /> : <MessageSquare size={20} strokeWidth={1.7} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label="MOJLUXURY styling concierge"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-20 right-4 sm:right-5 z-30 w-[calc(100vw-2rem)] sm:w-[350px] max-h-[70vh] bg-ivory rounded-2xl shadow-2xl border border-obsidian/15 flex flex-col overflow-hidden"
          >
            <div className="px-4 py-3.5 bg-obsidian text-ivory flex items-center justify-between">
              <div>
                <span className="block font-serif text-sm tracking-wide">MOJLUXURY Concierge</span>
                <span className="block text-[10px] uppercase tracking-[0.16em] text-gold">
                  Styling &amp; Order Support
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close styling concierge"
                className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full hover:bg-ivory/10 text-ivory/80 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-sand/30 max-h-[260px]">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-obsidian text-ivory'
                        : 'bg-white border border-obsidian/10 text-obsidian'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.showWhatsAppButton && (
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1.5 bg-obsidian text-ivory hover:bg-charcoal text-[10px] uppercase tracking-[0.14em] px-3 py-2 transition-colors"
                      >
                        <MessageCircle size={13} />
                        Chat on WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="text-[11px] text-muted italic">Typing...</div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-3.5 bg-ivory border-t border-obsidian/10">
              <span className="block text-[9px] uppercase tracking-[0.18em] text-muted font-semibold mb-2">
                Quick Questions
              </span>
              <div className="flex flex-wrap gap-1.5">
                {PROMPTS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handlePromptClick(p.label, p.response, p.showWhatsApp)}
                    className="text-[11px] bg-white hover:bg-sand text-obsidian border border-obsidian/15 px-3 py-1.5 rounded-full transition-colors cursor-pointer"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

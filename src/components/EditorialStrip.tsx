import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import essentialsEditImg from '../assets/essentials_2.jpg';
import eveningEditImg from '../assets/hero_carousel_7.jpg';
import tailoringEditImg from '../assets/hero_carousel_1.jpg';
import denimEditImg from '../assets/hero_carousel_4.jpg';

interface EditorialStripProps {
  onSelectCategory: (category: string) => void;
}

const TICKER_ITEMS = [
  'Ready-to-Wear',
  'Complimentary Bespoke Fit',
  'Natural Silks & Linen',
  'Worldwide DHL Express',
  'Handcrafted in Lagos',
];

const EDITS = [
  {
    category: 'Essentials',
    title: 'Essentials',
    subtitle: 'Effortless daily silk & linen',
    image: essentialsEditImg,
  },
  {
    category: 'Evening',
    title: 'Evening & Occasion',
    subtitle: 'Sculpted gowns & velvet drapes',
    image: eveningEditImg,
  },
  {
    category: 'Tailoring',
    title: 'Bespoke Tailoring',
    subtitle: 'Sharp suits & structured coats',
    image: tailoringEditImg,
  },
  {
    category: 'Denim',
    title: 'Modern Denim',
    subtitle: 'Elevated utility silhouettes',
    image: denimEditImg,
  },
];

export function EditorialStrip({ onSelectCategory }: EditorialStripProps) {
  return (
    <div className="w-full bg-ivory">
      {/* Quiet Editorial Marquee Strip */}
      <div
        aria-label="Brand highlights"
        className="w-full bg-sand/75 border-y border-obsidian/10 py-3 overflow-hidden select-none"
      >
        <div className="animate-marquee">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-obsidian/80 whitespace-nowrap"
            >
              <span className="px-6 sm:px-8">{item}</span>
              <span className="text-gold text-[9px]" aria-hidden="true">
                &#9670;
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Shop by Edit 4-Column Portrait Showcase */}
      <section
        aria-label="Shop by edit"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-6 sm:pt-20 sm:pb-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8 sm:mb-10">
          <div>
            <span className="text-[10px] sm:text-[11px] text-gold-dark uppercase tracking-[0.24em] font-medium block mb-1.5">
              Curated Edits
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-obsidian">
              Shop by Edit
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-muted max-w-xs">
            Explore our four signature wardrobe pillars tailored for modern dressing.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6">
          {EDITS.map((edit, idx) => (
            <motion.button
              key={edit.category}
              type="button"
              onClick={() => onSelectCategory(edit.category)}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.06, ease: 'easeOut' }}
              className="group relative aspect-[3/4] w-full overflow-hidden bg-sand text-left shadow-[0_6px_24px_rgba(20,17,15,0.06)] hover:shadow-[0_16px_40px_rgba(20,17,15,0.14)] border border-obsidian/10 transition-shadow duration-300 cursor-pointer"
            >
              <img
                src={edit.image}
                alt={`${edit.title} collection`}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex flex-col justify-end">
                <h3 className="font-serif text-lg sm:text-xl font-normal text-ivory leading-snug">
                  {edit.title}
                </h3>
                <p className="text-[11px] text-ivory/75 mt-0.5 line-clamp-1">
                  {edit.subtitle}
                </p>
                <span className="mt-2.5 inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-gold group-hover:text-ivory transition-colors duration-300">
                  Explore
                  <ArrowRight
                    size={12}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </section>
    </div>
  );
}

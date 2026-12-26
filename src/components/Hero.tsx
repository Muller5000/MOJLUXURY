import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import heroImage1 from '../assets/hero_carousel_1.jpg';
import heroImage4 from '../assets/hero_carousel_4.jpg';
import heroImage5 from '../assets/hero_carousel_5.jpg';
import heroImage6 from '../assets/hero_carousel_6.jpg';
import heroImage7 from '../assets/hero_carousel_7.jpg';
import heroImage8 from '../assets/hero_carousel_8.jpg';

const images = [
  { src: heroImage6, alt: 'MOJLUXURY evening silk velvet silhouette' },
  { src: heroImage1, alt: 'MOJLUXURY tailored executive power suit' },
  { src: heroImage7, alt: 'MOJLUXURY architectural Mikado evening gown' },
  { src: heroImage4, alt: 'MOJLUXURY modern tailored denim jacket' },
  { src: heroImage8, alt: 'MOJLUXURY hand-embellished gala dress' },
  { src: heroImage5, alt: 'MOJLUXURY contemporary cargo denim trousers' },
];

interface HeroProps {
  onShopAll: () => void;
  onExploreBespoke: () => void;
}

export function Hero({ onShopAll, onExploreBespoke }: HeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      aria-label="Featured collection"
      className="relative w-full bg-obsidian text-ivory overflow-hidden min-h-[76vh] lg:min-h-[84vh] flex items-end"
    >
      {/* Background Carousel */}
      <div className="absolute inset-0 z-0 bg-obsidian">
        <AnimatePresence mode="sync">
          <motion.img
            key={currentIndex}
            src={images[currentIndex].src}
            alt={images[currentIndex].alt}
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.1, ease: 'easeInOut' },
              scale: { duration: 6, ease: 'easeOut' },
            }}
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
        </AnimatePresence>

        {/* Refined Editorial Gradient Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/88 via-obsidian/50 to-obsidian/25 md:via-obsidian/35 md:to-obsidian/15 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/75 via-obsidian/25 to-transparent z-10 hidden md:block" />
      </div>

      {/* Editorial Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pb-14 pt-28 md:pb-20">
        <div className="max-w-xl text-center md:text-left mx-auto md:mx-0">
          <span className="inline-block text-[10px] sm:text-xs text-gold uppercase tracking-[0.26em] font-medium mb-4">
            Lagos Atelier &bull; Ready-to-Wear &amp; Bespoke
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal tracking-tight leading-[1.08] text-ivory">
            Timeless Silhouettes,{' '}
            <span className="italic text-sand">Tailored to You</span>
          </h1>

          <p className="mt-5 text-sm sm:text-base text-ivory/85 font-light leading-relaxed max-w-md mx-auto md:mx-0">
            Contemporary Nigerian luxury fashion crafted from natural silks, structured tailoring, and modern essentials&mdash;delivered worldwide.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center md:items-start justify-center md:justify-start gap-3.5">
            <button
              type="button"
              onClick={onShopAll}
              className="w-full sm:w-auto min-h-[48px] bg-ivory text-obsidian hover:bg-sand hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(20,17,15,0.22)] active:translate-y-0 px-8 py-3.5 text-xs font-medium tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer"
            >
              Shop Collection
            </button>
            <button
              type="button"
              onClick={onExploreBespoke}
              className="w-full sm:w-auto min-h-[48px] bg-obsidian/35 backdrop-blur-xs border border-ivory/60 text-ivory hover:bg-ivory hover:text-obsidian hover:-translate-y-0.5 active:translate-y-0 px-8 py-3.5 text-xs font-medium tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer"
            >
              Bespoke Tailoring
            </button>
          </div>
        </div>

        {/* Slide Counter & Indicators (offset from concierge FAB) */}
        <div className="mt-10 md:mt-0 md:absolute md:bottom-10 md:right-24 flex items-center justify-center gap-4">
          <span className="text-[11px] font-medium tracking-[0.22em] text-ivory/80 tabular-nums">
            {String(currentIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-2">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`View featured look ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentIndex ? 'w-8 bg-gold' : 'w-2 bg-ivory/45 hover:bg-ivory/80'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

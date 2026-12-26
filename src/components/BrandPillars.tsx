import React from 'react';
import { Scissors, Sparkles, Truck, ArrowRight } from 'lucide-react';
import atelierVideo from '../assets/atelier_video.mp4';

interface BrandPillarsProps {
  onShopTailoring: () => void;
  onOpenSizeGuide: () => void;
}

export function BrandPillars({ onShopTailoring, onOpenSizeGuide }: BrandPillarsProps) {
  const pillars = [
    {
      icon: Sparkles,
      title: 'Curated Ready-to-Wear',
      description:
        'Elevated everyday staples, fluid silks, and occasion silhouettes in UK sizes 6–24, constructed with generous seam allowances.',
    },
    {
      icon: Scissors,
      title: 'Complimentary Bespoke Fit',
      description:
        'Submit your measurements on any piece at zero extra fee. Our Victoria Island tailors drape every order to your exact proportions.',
    },
    {
      icon: Truck,
      title: 'Worldwide DHL Express',
      description:
        'Same-day and standard Lagos delivery, interstate shipping nationwide, and tracked 5–7 day DHL Express delivery globally.',
    },
  ];

  return (
    <section
      id="bespoke-section"
      aria-label="The bespoke atelier"
      className="py-20 md:py-28 px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20"
    >
      {/* Split Bespoke Atelier Feature */}
      <div className="bg-obsidian editorial-grain text-ivory overflow-hidden border border-gold/25 shadow-[0_18px_48px_rgba(20,17,15,0.12)] grid grid-cols-1 lg:grid-cols-2 mb-16 md:mb-20">
        <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center space-y-6 order-2 lg:order-1">
          <span className="text-[11px] text-gold uppercase tracking-[0.24em] font-medium">
            The MOJLUXURY Atelier
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.1] text-ivory">
            Tailored to Your Exact Silhouette
          </h2>
          <p className="text-sm sm:text-base text-ivory/80 font-light leading-relaxed max-w-md">
            Mass-produced sizing rarely honors individual proportions. Every MOJLUXURY garment can be cut and finished to your custom measurements inside our Victoria Island atelier&mdash;at no additional tailoring charge.
          </p>
          <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
            <button
              type="button"
              onClick={onShopTailoring}
              className="min-h-[48px] bg-ivory text-obsidian hover:bg-sand px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              Shop Tailoring
              <ArrowRight size={14} />
            </button>
            <button
              type="button"
              onClick={onOpenSizeGuide}
              className="min-h-[48px] border border-ivory/40 text-ivory hover:bg-ivory/10 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] transition-colors cursor-pointer"
            >
              View Size Guide
            </button>
          </div>
        </div>

        <div className="relative aspect-[3/4] sm:aspect-[4/5] lg:aspect-auto lg:min-h-[540px] overflow-hidden bg-charcoal order-1 lg:order-2">
          <video
            src={atelierVideo}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label="MOJLUXURY bespoke Ankara two-piece garment showcase"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>

      {/* Three Service Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className="bg-sand/55 border border-obsidian/10 p-8 flex flex-col space-y-4"
            >
              <div className="w-11 h-11 rounded-full bg-ivory border border-obsidian/10 flex items-center justify-center text-gold-dark">
                <Icon size={19} strokeWidth={1.6} />
              </div>
              <h3 className="font-serif text-xl text-obsidian font-normal">
                {pillar.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                {pillar.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

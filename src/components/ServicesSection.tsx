'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { SERVICES } from '@/lib/data';
import { 
  Compass, 
  Palette, 
  Sparkles, 
  Building2, 
  CheckCircle2, 
  ArrowRight,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function ServicesSection() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass':
        return <Compass className="w-5 h-5 text-[#9C5427]" />;
      case 'Palette':
        return <Palette className="w-5 h-5 text-[#9C5427]" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#9C5427]" />;
      case 'Building2':
        return <Building2 className="w-5 h-5 text-[#9C5427]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#9C5427]" />;
    }
  };

  const scrollPrev = () => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const card = container.firstElementChild as HTMLElement;
    const cardWidth = card ? card.offsetWidth + 24 : 450;
    container.scrollBy({ left: -cardWidth, behavior: 'smooth' });
  };

  const scrollNext = () => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const card = container.firstElementChild as HTMLElement;
    const cardWidth = card ? card.offsetWidth + 24 : 450;
    container.scrollBy({ left: cardWidth, behavior: 'smooth' });
  };

  const scrollToIndex = (index: number) => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const targetCard = container.children[index] as HTMLElement;
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  };

  const handleScroll = () => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const scrollLeft = container.scrollLeft;
    const card = container.firstElementChild as HTMLElement;
    const cardWidth = card ? card.offsetWidth + 24 : 450;
    const newIndex = Math.round(scrollLeft / cardWidth);
    setActiveIndex(Math.min(Math.max(newIndex, 0), SERVICES.length - 1));
    setCanScrollLeft(scrollLeft > 15);
    setCanScrollRight(scrollLeft < container.scrollWidth - container.clientWidth - 15);
  };

  useEffect(() => {
    if (sliderRef.current) {
      setCanScrollLeft(false);
      setCanScrollRight(sliderRef.current.scrollWidth > sliderRef.current.clientWidth);
    }
  }, []);

  return (
    <section id="services" className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] border-t border-[#1A1815]/8 relative select-none scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="flex items-center justify-center gap-2.5 mb-3">
            <span className="w-6 h-[1.5px] bg-[#9C5427]" />
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] font-semibold text-[#9C5427]">
              FULL DISCIPLINE CAPABILITIES
            </span>
            <span className="w-6 h-[1.5px] bg-[#9C5427]" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-black uppercase text-[#1A1815] mb-3 tracking-tight">
            OUR SIGNATURE SERVICES.
          </h2>
          <p className="text-[#68625A] text-sm sm:text-base leading-relaxed">
            From initial concept sketches to technical coordination and turnkey delivery across Odisha, we execute with perfection.
          </p>
        </div>

        {/* Side-by-Side Sliding Carousel with Side Arrow Arcs */}
        <div className="relative group/slider">

          {/* Left Side Arrow Arc Button */}
          <button
            type="button"
            onClick={scrollPrev}
            disabled={!canScrollLeft}
            aria-label="Previous service"
            className={`absolute -left-3 sm:-left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-white/95 hover:bg-[#9C5427] text-[#1A1815] hover:text-white shadow-[0_12px_36px_rgba(44,30,22,0.22)] border border-[#1A1815]/10 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-md group disabled:opacity-20 disabled:pointer-events-none disabled:hover:scale-100`}
            title="Slide to Previous Service"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 group-hover:-translate-x-0.5 transition-transform" />
          </button>

          {/* Right Side Arrow Arc Button */}
          <button
            type="button"
            onClick={scrollNext}
            disabled={!canScrollRight}
            aria-label="Next service"
            className={`absolute -right-3 sm:-right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-white/95 hover:bg-[#9C5427] text-[#1A1815] hover:text-white shadow-[0_12px_36px_rgba(44,30,22,0.22)] border border-[#1A1815]/10 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-md group disabled:opacity-20 disabled:pointer-events-none disabled:hover:scale-100`}
            title="Slide to Next Service"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Side-by-Side Sliding Track with Snap Stops */}
          <div
            ref={sliderRef}
            onScroll={handleScroll}
            className="flex items-stretch gap-6 sm:gap-7 overflow-x-auto scroll-smooth snap-x snap-mandatory py-4 px-2 sm:px-3 no-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {SERVICES.map((srv, idx) => (
              <div
                key={srv.id}
                className="snap-start w-[85vw] sm:w-[400px] md:w-[430px] lg:w-[440px] flex-shrink-0 rounded-2xl bg-white border border-[#1A1815]/10 shadow-[0_8px_30px_rgba(26,24,21,0.04)] hover:shadow-[0_22px_50px_rgba(26,24,21,0.12)] transition-all duration-500 flex flex-col justify-between group hover:-translate-y-1.5 overflow-hidden"
              >
                <div>
                  {srv.image && (
                    <div className="w-full aspect-[16/10] bg-[#FAF8F5] relative overflow-hidden group/img">
                      <img
                        src={srv.image}
                        alt={srv.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1815]/65 via-[#1A1815]/10 to-black/15" />

                      <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                        <span className="px-2 py-1 bg-[#1A1815]/85 backdrop-blur-md text-white text-[10px] font-mono font-bold rounded-md tracking-wider">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="w-8 h-8 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center text-[#9C5427] shadow-xs">
                          {getIcon(srv.icon)}
                        </span>
                      </div>

                      <span className="absolute top-3.5 right-3.5 text-[10px] uppercase tracking-[0.14em] text-[#1A1815] font-bold px-3 py-1 rounded-full bg-white/95 backdrop-blur-md shadow-xs">
                        {srv.metric}
                      </span>
                    </div>
                  )}

                  <div className="p-6 sm:p-7 pb-0">
                    <h4 className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#9C5427] mb-1.5">
                      {srv.subtitle}
                    </h4>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1A1815] group-hover:text-[#9C5427] transition-colors mb-3">
                      {srv.title}
                    </h3>

                    <p className="text-sm text-[#68625A] leading-relaxed mb-5">
                      {srv.description}
                    </p>
                  </div>
                </div>

                {/* Feature items & Action */}
                <div className="px-6 sm:px-7 pb-6 sm:pb-7">
                  <div className="border-t border-[#1A1815]/10 pt-4 space-y-2 mb-5">
                    {srv.features.map((feat, i) => (
                      <div key={i} className="flex items-center space-x-2.5 text-xs sm:text-sm text-[#1A1815]">
                        <CheckCircle2 className="w-4 h-4 text-[#9C5427] flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href="#packages"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#1A1815] hover:bg-[#9C5427] text-white font-semibold text-xs uppercase tracking-widest transition-colors shadow-xs"
                  >
                    <span>Get Quote on {srv.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Indicators */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {SERVICES.map((srv, idx) => (
              <button
                key={srv.id}
                onClick={() => scrollToIndex(idx)}
                aria-label={`Go to ${srv.title}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  activeIndex === idx 
                    ? 'w-8 bg-[#9C5427]' 
                    : 'w-2 bg-[#1A1815]/20 hover:bg-[#1A1815]/40'
                }`}
              />
            ))}
          </div>

        </div>

        {/* Link to Full Dedicated Services Page with Editorial Representations */}
        <div className="mt-8 sm:mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#1A1815] hover:bg-[#9C5427] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg transition-all hover:gap-4 cursor-pointer"
          >
            <span>Explore Full Services Gallery &amp; Specifications</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}

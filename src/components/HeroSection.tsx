'use client';

import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  ChevronRight, 
  ChevronLeft
} from 'lucide-react';

// High-quality, watermark-free interior background slides for the hero showcase
const HERO_BACKGROUNDS = [
  {
    id: 'slide-1',
    image: '/images/casa-noir/hero-living.jpg',
    title: 'Space Planning That Works',
    location: 'Patia Villa, Bhubaneswar',
  },
  {
    id: 'slide-2',
    image: '/images/casa-noir/urban-wood.jpg',
    title: "Materials Built for Odisha's Climate",
    location: 'Bhubaneswar Residence',
  },
  {
    id: 'slide-3',
    image: '/images/hero/herobg2.webp',
    title: '3D Design Before We Build',
    location: 'Chandrasekharpur Duplex, Cuttack',
  },
  {
    id: 'slide-4',
    image: '/images/casa-noir/neutral-decor.jpg',
    title: 'Modular Kitchens & Wardrobes',
    location: 'Saheed Nagar, Bhubaneswar',
  },
  {
    id: 'slide-5',
    image: '/images/casa-noir/cozy-living.jpg',
    title: '45-Day Turnkey Handover',
    location: 'Puri Coastal Villa',
  },
  {
    id: 'slide-6',
    image: '/images/ourprojects/DEBABRATA%20SIR%20SITE/extracted/img-01.jpg',
    title: '10-Year Carcass Warranty',
    location: 'Debabrata Sir Site, Odisha',
  },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [loadedSlides, setLoadedSlides] = useState<number[]>([0]);

  // Progressively preload the next slide smoothly instead of downloading all 6 eagerly on initial load
  useEffect(() => {
    const nextIdx = (activeSlide + 1) % HERO_BACKGROUNDS.length;
    const preloader = window.setTimeout(() => {
      setLoadedSlides((prev) => (prev.includes(nextIdx) ? prev : [...prev, nextIdx]));
    }, 1500);
    return () => window.clearTimeout(preloader);
  }, [activeSlide]);

  // Auto-advance backgrounds smoothly every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_BACKGROUNDS.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    const next = (activeSlide + 1) % HERO_BACKGROUNDS.length;
    setLoadedSlides((prev) => (prev.includes(next) ? prev : [...prev, next]));
    setActiveSlide(next);
  };

  const prevSlide = () => {
    const prevIdx = (activeSlide - 1 + HERO_BACKGROUNDS.length) % HERO_BACKGROUNDS.length;
    setLoadedSlides((prev) => (prev.includes(prevIdx) ? prev : [...prev, prevIdx]));
    setActiveSlide(prevIdx);
  };

  return (
    <>
      {/* ===================================================================== */}
      {/* FULL-VIEWPORT CINEMATIC HERO (EXACT DITTO REFERENCE STYLE)             */}
      {/* ===================================================================== */}
      <section 
        id="home" 
        className="relative w-full min-h-[100svh] flex flex-col justify-between select-none overflow-hidden bg-[#1A1815] text-white"
      >
        {/* =================================================================== */}
        {/* 1. SMOOTH CROSSFADING BACKGROUND IMAGES (LAZY PRELOADED) */}
        {/* =================================================================== */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {HERO_BACKGROUNDS.map((bg, idx) => {
            const isActive = activeSlide === idx;
            const shouldMount = isActive || loadedSlides.includes(idx);
            if (!shouldMount) return null;
            return (
              <div
                key={bg.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              >
                <img
                  src={bg.image}
                  alt={bg.title}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding={idx === 0 ? 'sync' : 'async'}
                  fetchPriority={idx === 0 ? 'high' : 'low'}
                  className={`w-full h-full object-cover object-center transition-transform duration-[7000ms] ease-out ${
                    isActive ? 'scale-105' : 'scale-100'
                  }`}
                />
              </div>
            );
          })}

          {/* Minimal Gentle Vignettes ONLY at Top & Bottom edges: ZERO Center Tint */}
          {/* Top Edge Vignette: Ensures navbar links are readable without darkening the room */}
          <div className="absolute top-0 left-0 right-0 h-32 sm:h-40 bg-gradient-to-b from-black/50 via-black/15 to-transparent z-10 pointer-events-none" />
          
          {/* Bottom Edge Vignette: Soft anchor for the bottom text */}
          <div className="absolute bottom-0 left-0 right-0 h-36 sm:h-48 bg-gradient-to-t from-black/60 via-black/15 to-transparent z-10 pointer-events-none" />
        </div>

        {/* Top Spacer to balance the bottom bar height and allow precise centering */}
        <div className="relative z-10 h-16 sm:h-20 w-full pointer-events-none" aria-hidden="true" />

        {/* =================================================================== */}
        {/* 2. MAIN EDITORIAL CONTENT: STAGGERED HEADLINES SLIGHTLY DOWN IN DEAD CENTER */}
        {/* =================================================================== */}
        <div className="relative z-20 my-auto w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center translate-y-3 sm:translate-y-5 md:translate-y-6 py-2 sm:py-4">
          
          {/* Eyebrow */}
          <div className="mb-3 sm:mb-4">
            <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.24em] text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              <span className="w-6 h-[1.5px] bg-[#E89B5E]" />
              Interior Designers in Bhubaneswar
            </span>
          </div>

          {/* Top Line 1: INSPIRED SPACES (Left Aligned) */}
          <div className="w-full">
            <h1 className="text-3xl min-[380px]:text-4xl sm:text-6xl md:text-7xl lg:text-[84px] xl:text-[96px] font-black font-sans text-white uppercase tracking-[-0.03em] leading-[0.92] drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)]">
              INSPIRED SPACES
            </h1>
          </div>

          {/* Stepped Line 2: ELEVATED LIVING (Offset to the Right) */}
          <div className="w-full flex justify-end mt-1.5 sm:mt-2.5 md:mt-3">
            <h2 className="text-3xl min-[380px]:text-4xl sm:text-6xl md:text-7xl lg:text-[84px] xl:text-[96px] font-black font-sans text-white uppercase tracking-[-0.03em] leading-[0.92] text-right drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)]">
              ELEVATED LIVING
            </h2>
          </div>

          {/* Subtitle Description on the Left beneath Line 1 + CTA Buttons */}
          <div className="mt-5 sm:mt-7 md:mt-8 max-w-md lg:max-w-lg flex flex-col items-start">
            <p className="text-xs sm:text-sm md:text-base text-white/95 font-medium leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
              Kalyan Design Studio designs and builds complete home and office interiors in Bhubaneswar, Cuttack and Puri. From 2D plans and 3D designs to a 45-day turnkey handover, one team handles everything, with an itemised quote before work begins.
            </p>

            {/* Quick Action Pill Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-5 sm:mt-6">
              <a
                href="#packages"
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#9C5427] hover:bg-[#85451D] text-white font-semibold text-xs sm:text-sm uppercase tracking-wider shadow-[0_10px_25px_rgba(156,84,39,0.45)] transition-all hover:gap-3 cursor-pointer"
              >
                <span>Explore Packages</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/40 font-semibold text-xs sm:text-sm uppercase tracking-wider backdrop-blur-md shadow-md transition-all cursor-pointer"
              >
                <span>Our Services</span>
              </a>
            </div>
          </div>

        </div>

        {/* =================================================================== */}
        {/* 3. BOTTOM 3 ARCHITECTURAL HIGHLIGHTS & DISCREET SLIDE SWITCHER      */}
        {/* =================================================================== */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-7 sm:pb-9 pt-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            
            {/* 3 Highlights matching PDF hero captions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-8 text-white flex-1">
              {/* Highlight 1 */}
              <div className="flex items-center gap-2.5 group">
                <span className="text-[11px] sm:text-xs font-mono font-bold text-[#C49B7E] drop-shadow-sm">01</span>
                <span className="text-xs sm:text-sm font-semibold tracking-wide text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                  Space Planning That Works
                </span>
              </div>

              {/* Highlight 2 */}
              <div className="flex items-center gap-2.5 group">
                <span className="text-[11px] sm:text-xs font-mono font-bold text-[#C49B7E] drop-shadow-sm">02</span>
                <span className="text-xs sm:text-sm font-semibold tracking-wide text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                  Materials Built for Odisha&apos;s Climate
                </span>
              </div>

              {/* Highlight 3 */}
              <div className="flex items-center gap-2.5 group">
                <span className="text-[11px] sm:text-xs font-mono font-bold text-[#C49B7E] drop-shadow-sm">03</span>
                <span className="text-xs sm:text-sm font-semibold tracking-wide text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                  {HERO_BACKGROUNDS[activeSlide]?.title || '3D Design Before We Build'}
                </span>
              </div>
            </div>

            {/* Discreet Slide Switcher Controls (Bottom Right - Completely clear of the central room view) */}
            <div className="flex items-center gap-2.5 bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 self-start sm:self-auto shadow-md">
              <span className="text-[11px] font-mono font-bold text-white tracking-widest">
                0{activeSlide + 1} / 0{HERO_BACKGROUNDS.length}
              </span>
              <div className="w-6 h-[1.5px] bg-white/30 relative overflow-hidden rounded-full">
                <div 
                  className="absolute inset-y-0 left-0 bg-[#9C5427] transition-all duration-500 rounded-full"
                  style={{ width: `${((activeSlide + 1) / HERO_BACKGROUNDS.length) * 100}%` }}
                />
              </div>
              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous Slide"
                  className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next Slide"
                  className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
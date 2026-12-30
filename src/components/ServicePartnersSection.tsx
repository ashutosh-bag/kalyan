'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  Handshake,
  Lightbulb,
  Leaf,
  Smile,
  Layers,
  Wrench,
  Zap,
  Droplets,
} from 'lucide-react';
import { SERVICE_PARTNERS } from '@/lib/services-data';

const COMMITMENTS = [
  {
    icon: ShieldCheck,
    title: 'Quality Assurance',
    desc: 'Trusted brands that meet the highest standards.',
  },
  {
    icon: Handshake,
    title: 'Reliable Partnerships',
    desc: 'Timely delivery and consistent material support.',
  },
  {
    icon: Lightbulb,
    title: 'Innovative Solutions',
    desc: 'Cutting-edge hardware, lighting & smart finishes.',
  },
  {
    icon: Leaf,
    title: 'Sustainable Approach',
    desc: 'Eco-friendly, low-VOC & durable products.',
  },
  {
    icon: Smile,
    title: 'Customer Satisfaction',
    desc: 'Spaces crafted to exceed every expectation.',
  },
];

interface PartnerLane {
  id: string;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  direction: 'left' | 'right';
  duration: string;
  brandNames: string[];
}

const PARTNER_LANES: PartnerLane[] = [
  {
    id: 'plywood',
    label: 'Plywood, Boards & Adhesives',
    subtitle: 'Boiling-water-resistant marine ply, engineered timber & bonding',
    icon: Layers,
    direction: 'left',
    duration: '36s',
    brandNames: ['Greenply', 'CenturyPly', 'Sylvánply', 'Fevicol'],
  },
  {
    id: 'hardware',
    label: 'Hardware, Fittings & Appliances',
    subtitle: 'Soft-close hinges, modular organizers, locks & kitchen systems',
    icon: Wrench,
    direction: 'right',
    duration: '40s',
    brandNames: ['Häfele', 'Hettich', 'Ebco', 'Godrej', 'KAFF'],
  },
  {
    id: 'electrical',
    label: 'Electricals, Switchgear & Lighting',
    subtitle: 'Structured wiring, switches, circuit safety & architectural LEDs',
    icon: Zap,
    direction: 'left',
    duration: '42s',
    brandNames: ['Legrand', 'Schneider Electric', 'Anchor by Panasonic', 'Polycab', 'Philips Lighting'],
  },
  {
    id: 'bath-structure',
    label: 'Sanitaryware, Paints, Glass & Structure',
    subtitle: 'Luxury bath fittings, gypsum, emulsions, steel doors & cement',
    icon: Droplets,
    direction: 'right',
    duration: '44s',
    brandNames: ['Jaquar', 'Cera', 'Asian Paints', 'Saint-Gobain', 'Tata Pravesh', 'UltraTech Cement'],
  },
];

export default function ServicePartnersSection() {
  const [hoveredLaneId, setHoveredLaneId] = useState<string | null>(null);

  const partnerByName = new Map(SERVICE_PARTNERS.map((p) => [p.name, p]));

  return (
    <section
      id="service-partners"
      aria-label="Service Partners and Trusted Brands"
      className="scroll-mt-24 py-14 sm:py-18 bg-[#FAF8F5] border-t border-[#1A1815]/8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="flex items-center justify-center gap-2.5 mb-3">
            <span className="w-6 h-[1.5px] bg-[#9C5427]" />
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] font-semibold text-[#9C5427]">
              STRONG PARTNERSHIPS · SUPERIOR SPACES
            </span>
            <span className="w-6 h-[1.5px] bg-[#9C5427]" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black uppercase text-[#1A1815] tracking-tight mb-3">
            OUR SERVICE <span className="text-[#9C5427]">PARTNERS.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#68625A] leading-relaxed">
            Organized by what each authorized partner provides — from marine plywood and precision hardware to electricals, lighting, sanitaryware, and structural essentials.
          </p>
        </div>
      </div>

      {/* Categorized Slowly Sliding Rows (One Below the Other · Pause on Hover) */}
      <div className="space-y-6 sm:space-y-7 select-none">
        {PARTNER_LANES.map((lane) => {
          const Icon = lane.icon;
          const brands = lane.brandNames
            .map((name) => partnerByName.get(name))
            .filter((b): b is NonNullable<typeof b> => Boolean(b));
          // Repeat each row cleanly so even 4-brand categories fill ultrawide screens with zero gaps
          const marqueeBrands = [...brands, ...brands, ...brands, ...brands];
          const isPaused = hoveredLaneId === lane.id;

          return (
            <div
              key={lane.id}
              onMouseEnter={() => setHoveredLaneId(lane.id)}
              onMouseLeave={() => setHoveredLaneId(null)}
              onTouchStart={() => setHoveredLaneId(lane.id)}
              onTouchEnd={() => setHoveredLaneId(null)}
            >
              {/* Category Header Bar */}
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-8 h-8 rounded-xl bg-white border border-[#9C5427]/25 text-[#9C5427] flex items-center justify-center flex-shrink-0 shadow-2xs">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#1A1815] leading-tight">
                      {lane.label}
                    </h3>
                    <p className="text-[11px] text-[#68625A] truncate">
                      {lane.subtitle}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white border border-[#1A1815]/10 text-[#68625A] whitespace-nowrap">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isPaused ? 'bg-[#9C5427]' : 'bg-[#34A853] animate-pulse'
                    }`}
                  />
                  {isPaused ? 'Paused' : `${brands.length} Brands`}
                </span>
              </div>

              {/* Sliding Logo Lane */}
              <div className="relative overflow-hidden py-1">
                {/* Soft Edge Fade Masks */}
                <div className="hidden sm:block absolute left-0 top-0 bottom-0 w-16 lg:w-28 bg-gradient-to-r from-[#FAF8F5] to-transparent z-20 pointer-events-none" />
                <div className="hidden sm:block absolute right-0 top-0 bottom-0 w-16 lg:w-28 bg-gradient-to-l from-[#FAF8F5] to-transparent z-20 pointer-events-none" />

                <div
                  className={`${
                    lane.direction === 'left'
                      ? 'animate-marquee-left'
                      : 'animate-marquee-right'
                  } gap-4 sm:gap-5 pr-4 sm:pr-5`}
                  style={{
                    animationDuration: lane.duration,
                    animationPlayState: isPaused ? 'paused' : 'running',
                  }}
                >
                  {marqueeBrands.map((brand, idx) => (
                    <div
                      key={`${lane.id}-${brand.name}-${idx}`}
                      title={`${brand.name} — ${brand.category}`}
                      className="flex-shrink-0 w-[180px] sm:w-[215px] h-[106px] sm:h-[118px] rounded-2xl bg-white border border-[#1A1815]/8 shadow-[0_6px_20px_rgba(26,24,21,0.04)] hover:shadow-[0_12px_28px_rgba(156,84,39,0.14)] hover:border-[#9C5427]/35 transition-all duration-300 flex flex-col items-center justify-center p-3"
                    >
                      <div className="w-full h-[64px] sm:h-[72px] flex items-center justify-center">
                        <img
                          src={brand.logo}
                          alt={`${brand.name} logo`}
                          loading="lazy"
                          decoding="async"
                          className="max-w-full max-h-full w-auto h-auto object-contain"
                        />
                      </div>
                      <span className="mt-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#7D6858] truncate max-w-full">
                        {brand.category}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Subtle Hover Hint */}
      <div className="text-center mt-6">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#1A1815]/8 text-[11px] font-medium text-[#68625A]">
          Hover any category row to pause sliding
        </span>
      </div>

      {/* 5 Brand Commitment Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          {COMMITMENTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-[#1A1815]/8"
              >
                <span className="w-9 h-9 rounded-full bg-[#9C5427]/10 text-[#9C5427] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-tight text-[#1A1815]">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-[#68625A] leading-snug mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

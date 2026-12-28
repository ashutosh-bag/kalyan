'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  Handshake,
  Lightbulb,
  Leaf,
  Smile,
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

export default function ServicePartnersSection() {
  const [isHovered, setIsHovered] = useState(false);

  const rowOne = SERVICE_PARTNERS.slice(0, 10);
  const rowTwo = SERVICE_PARTNERS.slice(10);

  return (
    <section
      id="service-partners"
      aria-label="Service Partners and Trusted Brands"
      className="scroll-mt-24 py-14 sm:py-18 bg-[#FAF8F5] border-t border-[#1A1815]/8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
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
            We collaborate with India&apos;s most trusted manufacturers across plywood, hardware, lighting, sanitaryware, paints, and electricals to deliver spaces built to last.
          </p>
        </div>
      </div>

      {/* Dual Slowly Sliding Infinite Logo Marquee (Instant Pause on Hover) */}
      <div
        className="relative space-y-4 sm:space-y-5 select-none"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={() => setIsHovered(true)}
        onTouchEnd={() => setIsHovered(false)}
      >
        {/* Soft Side Fade Masks */}
        <div className="hidden sm:block absolute left-0 top-0 bottom-0 w-20 lg:w-28 bg-gradient-to-r from-[#FAF8F5] to-transparent z-20 pointer-events-none" />
        <div className="hidden sm:block absolute right-0 top-0 bottom-0 w-20 lg:w-28 bg-gradient-to-l from-[#FAF8F5] to-transparent z-20 pointer-events-none" />

        {/* Row 1: Slides Left Slowly */}
        <div className="overflow-hidden py-1">
          <div
            className="animate-marquee-left gap-4 sm:gap-5 pr-4 sm:pr-5"
            style={{
              animationDuration: '52s',
              animationPlayState: isHovered ? 'paused' : 'running',
            }}
          >
            {[...rowOne, ...rowOne].map((brand, idx) => (
              <div
                key={`r1-${brand.name}-${idx}`}
                title={`${brand.name} — ${brand.category}`}
                className="flex-shrink-0 w-[180px] sm:w-[210px] h-[94px] sm:h-[108px] rounded-2xl bg-white border border-[#1A1815]/8 shadow-[0_6px_22px_rgba(26,24,21,0.04)] hover:shadow-[0_12px_30px_rgba(156,84,39,0.14)] hover:border-[#9C5427]/35 transition-all duration-300 flex items-center justify-center p-3"
              >
                <img
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  loading="lazy"
                  className="max-w-full max-h-full w-auto h-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Slides Right Slowly */}
        <div className="overflow-hidden py-1">
          <div
            className="animate-marquee-right gap-4 sm:gap-5 pr-4 sm:pr-5"
            style={{
              animationDuration: '58s',
              animationPlayState: isHovered ? 'paused' : 'running',
            }}
          >
            {[...rowTwo, ...rowTwo].map((brand, idx) => (
              <div
                key={`r2-${brand.name}-${idx}`}
                title={`${brand.name} — ${brand.category}`}
                className="flex-shrink-0 w-[180px] sm:w-[210px] h-[94px] sm:h-[108px] rounded-2xl bg-white border border-[#1A1815]/8 shadow-[0_6px_22px_rgba(26,24,21,0.04)] hover:shadow-[0_12px_30px_rgba(156,84,39,0.14)] hover:border-[#9C5427]/35 transition-all duration-300 flex items-center justify-center p-3"
              >
                <img
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  loading="lazy"
                  className="max-w-full max-h-full w-auto h-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle Hover Status Pill */}
      <div className="text-center mt-5">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#1A1815]/8 text-[11px] font-medium text-[#68625A]">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isHovered ? 'bg-[#9C5427]' : 'bg-[#34A853] animate-pulse'
            }`}
          />
          {isHovered
            ? 'Paused on hover — move away to resume'
            : '20 Authorized Partner Brands · Hover to pause'}
        </span>
      </div>

      {/* 5 Brand Commitment Strip (Matching Portfolio Page 09 Right Rail) */}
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

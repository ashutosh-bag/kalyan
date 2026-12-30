'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Images,
  Layers,
} from 'lucide-react';
import { PortfolioServiceCategory } from '@/lib/services-data';

interface ServiceCategoryCardProps {
  service: PortfolioServiceCategory;
  index: number;
  onOpenDetail: (service: PortfolioServiceCategory, initialMediaIndex: number) => void;
  compact?: boolean;
}

const isPlanOr3D = (type: string) =>
  /2D|3D|Isometric|Cutaway|Elevation|Layout/i.test(type);

const isLightBackgroundPlan = (type: string) =>
  /2D Layout|3D Isometric|3D Cutaway|3D Layout/i.test(type);

export default function ServiceCategoryCard({
  service,
  index,
  onOpenDetail,
  compact = false,
}: ServiceCategoryCardProps) {
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const [portraitMap, setPortraitMap] = useState<Record<string, boolean>>({});
  const mediaCount = service.media.length;
  const activeMedia = service.media[activeMediaIdx] || service.media[0];
  const lightPlan = isLightBackgroundPlan(activeMedia.type);
  const isPortrait = Boolean(portraitMap[activeMedia.src]);
  const useContain = lightPlan || isPortrait;

  const markRatio = (src: string, img: HTMLImageElement) => {
    if (!img.naturalWidth || !img.naturalHeight) return;
    const portrait = img.naturalWidth / img.naturalHeight < 1.05;
    if (portraitMap[src] === portrait) return;
    setPortraitMap((prev) =>
      prev[src] === portrait ? prev : { ...prev, [src]: portrait }
    );
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveMediaIdx((prev) => (prev - 1 + mediaCount) % mediaCount);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveMediaIdx((prev) => (prev + 1) % mediaCount);
  };

  return (
    <article
      id={service.slug}
      className="scroll-mt-28 group rounded-[24px] bg-white border border-[#1A1815]/10 shadow-[0_8px_28px_rgba(26,24,21,0.045)] hover:shadow-[0_22px_52px_rgba(26,24,21,0.12)] transition-all duration-400 flex flex-col justify-between overflow-hidden hover:-translate-y-1"
    >
      <div>
        {/* Primary Interactive Multi-View Frame */}
        <div
          onClick={() => onOpenDetail(service, activeMediaIdx)}
          className={`relative w-full aspect-[16/10] overflow-hidden cursor-pointer select-none flex items-center justify-center ${
            lightPlan ? 'bg-[#FAF7F2]' : 'bg-[#1A1815]'
          }`}
        >
          {/* Ambient Blurred Fill for Portrait Images (Zero Awkward Cropping!) */}
          {isPortrait && !lightPlan && (
            <img
              src={activeMedia.src}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-45 pointer-events-none select-none"
            />
          )}

          <img
            key={activeMedia.src}
            src={activeMedia.src}
            alt={activeMedia.alt}
            loading="lazy"
            decoding="async"
            ref={(img) => {
              if (img && img.complete) markRatio(activeMedia.src, img);
            }}
            onLoad={(e) => markRatio(activeMedia.src, e.currentTarget)}
            className={`relative z-10 transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
              useContain
                ? 'w-full h-full object-contain'
                : 'w-full h-full object-cover object-center'
            } ${lightPlan ? 'p-1.5' : ''}`}
          />

          {/* Subtle gradient scrim for crisp badge contrast */}
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/65 via-transparent to-black/25 pointer-events-none" />

          {/* Top Left: Index + View Type Tag */}
          <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5">
            <span className="px-2 py-0.5 rounded-md bg-[#1A1815]/85 backdrop-blur-md text-white text-[10px] font-mono font-bold tracking-wider">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md shadow-xs ${
                isPlanOr3D(activeMedia.type)
                  ? 'bg-[#9C5427] text-white'
                  : 'bg-white/95 text-[#1A1815]'
              }`}
            >
              {isPlanOr3D(activeMedia.type) && <Layers className="w-2.5 h-2.5" />}
              {activeMedia.type}
            </span>
          </div>

          {/* Top Right: Total Views Pill */}
          <span className="absolute top-3 right-3 z-20 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/55 backdrop-blur-md text-white text-[10px] font-semibold tracking-wide border border-white/15">
            <Images className="w-3 h-3" />
            {activeMediaIdx + 1}/{mediaCount} Views
          </span>

          {/* Left / Right Arrows to Cycle Images Right on Card */}
          {mediaCount > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label={`Previous image for ${service.title}`}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-[#9C5427] text-[#1A1815] hover:text-white flex items-center justify-center shadow-md transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={`Next image for ${service.title}`}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-[#9C5427] text-[#1A1815] hover:text-white flex items-center justify-center shadow-md transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}

          {/* Bottom Caption Overlay */}
          <div className="absolute bottom-2.5 left-3 right-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
            <p className="text-[11px] font-medium text-white/95 line-clamp-1 drop-shadow">
              {activeMedia.caption}
            </p>
          </div>
        </div>

        {/* Multi-Photo Thumbnail Strip (Always Visible so Client Sees 2-3+ Views Instantly) */}
        <div className="px-3 pt-2.5 pb-1 bg-[#FAF8F5] border-b border-[#1A1815]/8">
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1.5"
            style={{ scrollbarWidth: 'none' }}
          >
            {service.media.map((item, idx) => {
              const isSelected = idx === activeMediaIdx;
              return (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setActiveMediaIdx(idx)}
                  onMouseEnter={() => setActiveMediaIdx(idx)}
                  title={`${item.type}: ${item.caption}`}
                  aria-label={`View ${item.caption}`}
                  className={`relative flex-shrink-0 w-[68px] h-[46px] sm:w-[74px] sm:h-[50px] rounded-lg overflow-hidden border-2 bg-[#EFEAE2] transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#9C5427] ring-2 ring-[#9C5427]/20 scale-[1.03]'
                      : 'border-transparent opacity-75 hover:opacity-100 hover:border-[#1A1815]/25'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
            decoding="async"
                    className={`w-full h-full object-center ${
                      isLightBackgroundPlan(item.type) ? 'object-contain bg-white p-0.5' : 'object-cover'
                    }`}
                  />
                  {isPlanOr3D(item.type) && (
                    <span className="absolute bottom-0.5 left-0.5 px-1 py-[1px] rounded bg-[#9C5427]/95 text-[7px] font-bold text-white uppercase tracking-tight leading-none">
                      {/2D/i.test(item.type) ? '2D' : '3D'}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Card Copy */}
        <div className={compact ? 'p-5 pb-3' : 'p-6 pb-4'}>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10px] uppercase tracking-[0.18em] font-bold text-[#9C5427]">
              {service.division === 'residential' ? 'Residential' : 'Commercial'}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#68625A] bg-[#FAF7F2] px-2.5 py-0.5 rounded-full border border-[#1A1815]/8">
              {service.badge}
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#1A1815] group-hover:text-[#9C5427] transition-colors leading-snug">
            {service.title}
          </h3>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7D6858] mt-0.5 mb-2.5">
            {service.subtitle}
          </p>
          <p className="text-xs sm:text-sm text-[#68625A] leading-relaxed line-clamp-3">
            {service.description}
          </p>

          {/* Compact Scope Highlights */}
          {!compact && (
            <ul className="mt-4 pt-3.5 border-t border-[#1A1815]/8 space-y-1.5">
              {service.highlights.slice(0, 3).map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-[#2C1E16]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#9C5427] flex-shrink-0 mt-0.5" />
                  <span className="line-clamp-1">{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Footer Row */}
      <div className={compact ? 'px-5 pb-5 pt-1' : 'px-6 pb-6 pt-1'}>
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t border-[#1A1815]/8">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#68625A]">
            <Clock className="w-3.5 h-3.5 text-[#9C5427] flex-shrink-0" />
            <span>{service.timeline}</span>
          </span>

          <button
            type="button"
            onClick={() => onOpenDetail(service, activeMediaIdx)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1A1815] hover:bg-[#9C5427] text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Gallery &amp; Specs</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

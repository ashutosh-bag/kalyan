'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  PhoneCall,
  Layers,
  Clock,
  ArrowRight,
  Maximize2,
} from 'lucide-react';
import { PortfolioServiceCategory } from '@/lib/services-data';

interface ServiceDetailModalProps {
  service: PortfolioServiceCategory | null;
  initialMediaIndex?: number;
  onClose: () => void;
  onBookService?: (serviceTitle: string) => void;
}

const isPlanOr3D = (type: string) =>
  /2D|3D|Isometric|Cutaway|Elevation|Layout/i.test(type);

const isLightBackgroundPlan = (type: string) =>
  /2D Layout|3D Isometric|3D Cutaway|3D Layout/i.test(type);

export default function ServiceDetailModal({
  service,
  initialMediaIndex = 0,
  onClose,
  onBookService,
}: ServiceDetailModalProps) {
  const [mediaIdx, setMediaIdx] = useState(initialMediaIndex);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setMediaIdx(initialMediaIndex);
  }, [service?.id, initialMediaIndex]);

  useEffect(() => {
    if (!service) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        setMediaIdx((prev) => (prev - 1 + service.media.length) % service.media.length);
      }
      if (e.key === 'ArrowRight') {
        setMediaIdx((prev) => (prev + 1) % service.media.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [service, onClose]);

  if (!mounted || !service) return null;

  const activeMedia = service.media[mediaIdx] || service.media[0];
  const count = service.media.length;
  const lightStage = isLightBackgroundPlan(activeMedia.type);

  const modalContent = (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center p-2.5 sm:p-5 bg-black/85 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${service.title} gallery and specifications`}
    >
      <div
        className="relative w-full max-w-5xl max-h-[94vh] overflow-y-auto bg-white rounded-[24px] sm:rounded-[30px] shadow-2xl border border-[#2C1E16]/10 text-[#2C1E16]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Header Bar (Never overlaps the photo!) */}
        <div className="sticky top-0 z-30 flex items-center justify-between gap-3 px-4 sm:px-7 py-3.5 bg-white/95 backdrop-blur-md border-b border-[#1A1815]/10">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full bg-[#FAF7F2] text-[#1A1815] border border-[#1A1815]/10">
                {service.division === 'residential' ? 'Residential' : 'Commercial'}
              </span>
              <span
                className={`inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full ${
                  isPlanOr3D(activeMedia.type)
                    ? 'bg-[#9C5427] text-white'
                    : 'bg-[#1A1815] text-white'
                }`}
              >
                {isPlanOr3D(activeMedia.type) && <Layers className="w-2.5 h-2.5" />}
                {activeMedia.type}
              </span>
            </div>
            <h3 className="text-base sm:text-xl font-black uppercase tracking-tight text-[#1A1815] truncate">
              {service.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1 text-xs font-mono font-bold px-3 py-1.5 rounded-full bg-[#FAF7F2] text-[#1A1815] border border-[#1A1815]/10">
              {mediaIdx + 1} / {count}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close service gallery"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#1A1815] hover:bg-[#9C5427] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Unobstructed Full-View Gallery Stage (Zero Flex Squash, Zero Unwanted Cropping!) */}
        <div
          className={`relative w-full h-[300px] sm:h-[420px] md:h-[480px] flex items-center justify-center overflow-hidden ${
            lightStage ? 'bg-[#FAF7F2]' : 'bg-[#171512]'
          }`}
        >
          {/* Ambient Blurred Backdrop (fills sides elegantly for portrait/narrow images) */}
          {!lightStage && (
            <img
              src={activeMedia.src}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-35 pointer-events-none select-none"
            />
          )}

          {/* Primary Crisp Full Image — NEVER cropped, NEVER flex-squashed, NEVER over-stretched past crispness */}
          <div className="relative z-10 w-full h-full flex items-center justify-center p-3 sm:p-5">
            <img
              key={activeMedia.src}
              src={activeMedia.src}
              alt={activeMedia.alt}
              className={`max-w-full max-h-full w-auto h-auto object-contain rounded-xl transition-opacity duration-200 ${
                lightStage
                  ? 'shadow-[0_12px_28px_rgba(26,24,21,0.12)] bg-white'
                  : 'shadow-[0_16px_40px_rgba(0,0,0,0.55)]'
              }`}
            />
          </div>

          {/* Prev / Next Controls */}
          {count > 1 && (
            <>
              <button
                type="button"
                onClick={() => setMediaIdx((p) => (p - 1 + count) % count)}
                aria-label="Previous image"
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/95 hover:bg-[#9C5427] text-[#1A1815] hover:text-white flex items-center justify-center shadow-xl border border-[#1A1815]/10 transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
              <button
                type="button"
                onClick={() => setMediaIdx((p) => (p + 1) % count)}
                aria-label="Next image"
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/95 hover:bg-[#9C5427] text-[#1A1815] hover:text-white flex items-center justify-center shadow-xl border border-[#1A1815]/10 transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </>
          )}
        </div>

        {/* Dedicated Caption & Open Full Image Bar (Clean, Never Covers Photo) */}
        <div className="px-4 sm:px-7 py-3 bg-[#1A1815] text-white flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs sm:text-sm font-medium text-white/95">
            {activeMedia.caption}
          </p>
          <div className="flex items-center gap-3 text-[11px]">
            <span className="sm:hidden font-mono font-bold text-white/80">
              {mediaIdx + 1} / {count}
            </span>
            <a
              href={activeMedia.src}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-white/80 hover:text-[#E7A97C] transition-colors font-semibold uppercase tracking-wider text-[10px]"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Open Full</span>
            </a>
          </div>
        </div>

        {/* Thumbnail Strip */}
        <div className="px-4 sm:px-7 py-3.5 bg-[#FAF8F5] border-b border-[#1A1815]/10">
          <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
            {service.media.map((m, i) => {
              const isActive = i === mediaIdx;
              return (
                <button
                  key={m.src}
                  type="button"
                  onClick={() => setMediaIdx(i)}
                  title={`${m.type}: ${m.caption}`}
                  className={`relative flex-shrink-0 w-24 h-16 sm:w-28 sm:h-[72px] rounded-xl overflow-hidden border-2 bg-[#EFEAE2] transition-all cursor-pointer ${
                    isActive
                      ? 'border-[#9C5427] ring-2 ring-[#9C5427]/25 scale-[1.03]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={m.src}
                    alt={m.caption}
                    className={`w-full h-full object-center ${
                      isLightBackgroundPlan(m.type) ? 'object-contain bg-white p-0.5' : 'object-cover'
                    }`}
                  />
                  <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/75 text-[9px] font-bold text-white uppercase tracking-tight leading-none">
                    {m.type.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Specifications Body */}
        <div className="p-5 sm:p-8 lg:p-9 space-y-6">
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-[#9C5427] mb-1.5">
              {service.subtitle}
            </h4>
            <p className="text-sm sm:text-base text-[#5C534A] leading-relaxed">
              {service.fullDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 pt-5 border-t border-[#1A1815]/10">
            <div>
              <h5 className="text-xs uppercase tracking-widest font-bold text-[#7D6858] mb-3">
                What&apos;s Included
              </h5>
              <ul className="space-y-2.5">
                {service.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1A1815]">
                    <CheckCircle2 className="w-4 h-4 text-[#9C5427] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="text-xs uppercase tracking-widest font-bold text-[#7D6858] mb-3">
                Materials &amp; Technical Standards
              </h5>
              <ul className="space-y-2.5">
                {service.materials.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#5C534A]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9C5427] flex-shrink-0 mt-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 p-4 rounded-xl bg-[#FAF7F2] border border-[#1A1815]/8 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#9C5427]" />
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#7D6858] block">
                      Typical Timeline
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[#1A1815]">
                      {service.timeline}
                    </span>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-[#9C5427] uppercase tracking-wider">
                  Turnkey
                </span>
              </div>
            </div>
          </div>

          {/* Modal CTA Footer */}
          <div className="pt-5 border-t border-[#1A1815]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <a
              href="tel:+917504041040"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#1A1815] hover:text-[#9C5427] transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-[#9C5427]" />
              <span>Call Studio: +91 75040 41040</span>
            </a>

            {onBookService ? (
              <button
                type="button"
                onClick={() => onBookService(service.title)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#9C5427] hover:bg-[#85451D] text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer"
              >
                <span>Get Free Quote for {service.shortTitle}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <a
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#9C5427] hover:bg-[#85451D] text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all"
              >
                <span>Book Free Site Visit</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}

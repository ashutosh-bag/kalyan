'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Home as HomeIcon,
  Building2,
  Layers,
  Compass,
  Wrench,
  Sofa,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import {
  PORTFOLIO_SERVICES,
  RESIDENTIAL_SERVICES,
  COMMERCIAL_SERVICES,
  SERVICE_DIVISIONS,
  SERVICE_PILLARS,
  PortfolioServiceCategory,
  ServiceDivision,
  ServicePillar,
} from '@/lib/services-data';
import ServiceCategoryCard from './ServiceCategoryCard';
import ServiceDetailModal from './ServiceDetailModal';

function renderSmallIcon(icon: ServicePillar['icon']) {
  const cls = 'w-3.5 h-3.5 text-[#9C5427]';
  switch (icon) {
    case 'home':
      return <HomeIcon className={cls} />;
    case 'building':
      return <Building2 className={cls} />;
    case 'compass':
      return <Compass className={cls} />;
    case 'wrench':
      return <Wrench className={cls} />;
    case 'sofa':
      return <Sofa className={cls} />;
    case 'lightbulb':
      return <Lightbulb className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
  }
}

export default function ServicesSection() {
  const [activeDivision, setActiveDivision] = useState<'all' | ServiceDivision>('residential');
  const [modalState, setModalState] = useState<{
    service: PortfolioServiceCategory;
    mediaIndex: number;
  } | null>(null);

  const visibleServices =
    activeDivision === 'residential'
      ? RESIDENTIAL_SERVICES
      : activeDivision === 'commercial'
      ? COMMERCIAL_SERVICES
      : PORTFOLIO_SERVICES;

  const activeDivisionMeta =
    activeDivision === 'all'
      ? null
      : SERVICE_DIVISIONS.find((d) => d.id === activeDivision) || null;

  return (
    <section
      id="services"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] border-t border-[#1A1815]/8 relative scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-9">
          <div className="flex items-center justify-center gap-2.5 mb-3">
            <span className="w-6 h-[1.5px] bg-[#9C5427]" />
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] font-semibold text-[#9C5427]">
              7 CORE DISCIPLINES · CONCEPT TO TURNKEY EXECUTION
            </span>
            <span className="w-6 h-[1.5px] bg-[#9C5427]" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-black uppercase text-[#1A1815] mb-3 tracking-tight">
            OUR SIGNATURE SERVICES.
          </h2>
          <p className="text-[#68625A] text-sm sm:text-base leading-relaxed">
            End-to-end interior solutions across <strong>{PORTFOLIO_SERVICES.length} specialized categories</strong> — covering Residential, Commercial, Design &amp; Planning, Execution &amp; Turnkey, Custom Work, Lighting &amp; Styling, and Specialized Services.
          </p>
        </div>

        {/* Compact 7-Pillar Overview Strip (Matches Portfolio Page 03) */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 sm:mb-10">
          {SERVICE_PILLARS.map((pillar) => (
            <Link
              key={pillar.id}
              href={`/services${pillar.targetHref}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#1A1815]/10 hover:border-[#9C5427] text-[11px] font-bold uppercase tracking-wider text-[#1A1815] hover:text-[#9C5427] shadow-2xs transition-all"
            >
              {renderSmallIcon(pillar.icon)}
              <span>
                {pillar.title} {pillar.accentWord}
              </span>
            </Link>
          ))}
        </div>

        {/* Clean Division Switcher Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-8 sm:mb-10">
          <button
            type="button"
            onClick={() => setActiveDivision('residential')}
            className={`inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeDivision === 'residential'
                ? 'bg-[#1A1815] text-white shadow-lg scale-[1.02]'
                : 'bg-white text-[#1A1815] border border-[#1A1815]/12 hover:border-[#9C5427] hover:text-[#9C5427]'
            }`}
          >
            <HomeIcon className="w-4 h-4" />
            <span>Residential Interior Services</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                activeDivision === 'residential'
                  ? 'bg-[#9C5427] text-white'
                  : 'bg-[#FAF7F2] text-[#9C5427]'
              }`}
            >
              {RESIDENTIAL_SERVICES.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveDivision('commercial')}
            className={`inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeDivision === 'commercial'
                ? 'bg-[#1A1815] text-white shadow-lg scale-[1.02]'
                : 'bg-white text-[#1A1815] border border-[#1A1815]/12 hover:border-[#9C5427] hover:text-[#9C5427]'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>Commercial Interior Services</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                activeDivision === 'commercial'
                  ? 'bg-[#9C5427] text-white'
                  : 'bg-[#FAF7F2] text-[#9C5427]'
              }`}
            >
              {COMMERCIAL_SERVICES.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveDivision('all')}
            className={`inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeDivision === 'all'
                ? 'bg-[#9C5427] text-white shadow-lg scale-[1.02]'
                : 'bg-white text-[#1A1815] border border-[#1A1815]/12 hover:border-[#9C5427] hover:text-[#9C5427]'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>View All Galleries</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                activeDivision === 'all'
                  ? 'bg-white/25 text-white'
                  : 'bg-[#FAF7F2] text-[#1A1815]'
              }`}
            >
              {PORTFOLIO_SERVICES.length}
            </span>
          </button>
        </div>

        {/* Active Division Context Bar */}
        {activeDivisionMeta && (
          <div className="mb-7 p-4 sm:p-5 rounded-2xl bg-white border border-[#1A1815]/8 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div className="flex items-start gap-3.5">
              <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#9C5427]/10 text-[#9C5427] font-mono font-black text-sm flex items-center justify-center">
                {activeDivisionMeta.number}
              </span>
              <div>
                <h3 className="text-base sm:text-lg font-black uppercase text-[#1A1815] tracking-tight">
                  {activeDivisionMeta.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#68625A] mt-0.5">
                  {activeDivisionMeta.description}
                </p>
              </div>
            </div>
            <span className="self-start md:self-center text-[11px] font-semibold uppercase tracking-wider text-[#9C5427] bg-[#FAF7F2] px-3.5 py-1.5 rounded-full border border-[#9C5427]/20 whitespace-nowrap">
              Tap thumbnails to switch views
            </span>
          </div>
        )}

        {/* Neat Responsive Multi-View Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {visibleServices.map((srv, idx) => (
            <ServiceCategoryCard
              key={srv.id}
              service={srv}
              index={idx}
              compact
              onOpenDetail={(service, mediaIndex) =>
                setModalState({ service, mediaIndex })
              }
            />
          ))}
        </div>

        {/* Quick Link to Full Dedicated Services Page */}
        <div className="mt-10 sm:mt-12 text-center flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/services"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#1A1815] hover:bg-[#9C5427] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg transition-all hover:gap-4 cursor-pointer"
          >
            <span>Explore Full 7-Pillar Breakdown, Process &amp; Partners</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Multi-View Gallery & Specification Modal */}
      <ServiceDetailModal
        service={modalState?.service || null}
        initialMediaIndex={modalState?.mediaIndex || 0}
        onClose={() => setModalState(null)}
      />
    </section>
  );
}

'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServiceCategoryCard from '@/components/ServiceCategoryCard';
import ServiceDetailModal from '@/components/ServiceDetailModal';
import { submitContactInquiry } from '@/lib/api-client';
import {
  PORTFOLIO_SERVICES,
  RESIDENTIAL_SERVICES,
  COMMERCIAL_SERVICES,
  SERVICE_DIVISIONS,
  SERVICE_PILLARS,
  DETAILED_PROCESS_STEPS,
  SERVICE_PARTNERS,
  PortfolioServiceCategory,
  ServiceDivision,
  ServicePillar,
} from '@/lib/services-data';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Ruler,
  Compass,
  Home as HomeIcon,
  Building2,
  Layers,
  Wrench,
  Sofa,
  Lightbulb,
  Sparkles,
  KeyRound,
} from 'lucide-react';

function renderPillarIcon(icon: ServicePillar['icon']) {
  const cls = 'w-5 h-5 text-[#9C5427]';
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

export default function ServicesPage() {
  const [selectedDivision, setSelectedDivision] = useState<'all' | ServiceDivision>('all');
  const [modalState, setModalState] = useState<{
    service: PortfolioServiceCategory;
    mediaIndex: number;
  } | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Modular Kitchen Services',
    location: 'Bhubaneswar',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const showResidential =
    selectedDivision === 'all' || selectedDivision === 'residential';
  const showCommercial =
    selectedDivision === 'all' || selectedDivision === 'commercial';

  const handleBookFromModal = (serviceTitle: string) => {
    setFormData((prev) => ({ ...prev, service: serviceTitle }));
    setModalState(null);
    setTimeout(() => {
      const el = document.getElementById('consultation');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const res = await submitContactInquiry({
        fullName: formData.name,
        email: formData.email,
        phone: formData.phone,
        projectType: formData.service,
        message: formData.message || `Consultation request for ${formData.service} (${formData.location})`,
      });
      if (res.success) {
        setSubmitSuccess(true);
        setFormData({
          name: '',
          phone: '',
          email: '',
          service: 'Modular Kitchen Services',
          location: 'Bhubaneswar',
          message: '',
        });
      } else {
        setSubmitError(
          res.error || 'Submission failed. Please call +91 75040 41040 or try again.'
        );
      }
    } catch {
      setSubmitError('Network error. Please call +91 75040 41040 or email info@kalyandesignstudio.com.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resMeta = SERVICE_DIVISIONS[0];
  const comMeta = SERVICE_DIVISIONS[1];

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2C1E16] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 w-full pt-28 sm:pt-36 pb-20 sm:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* =============================================================== */}
          {/* 1. SERVICES EDITORIAL HEADER                                     */}
          {/* =============================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 sm:mb-12">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2.5 mb-3 sm:mb-4">
                <span className="w-8 h-[1.5px] bg-[#9C5427]" />
                <span className="text-xs sm:text-sm uppercase tracking-[0.22em] font-semibold text-[#7D6858]">
                  COMPLETE INTERIOR DESIGN SOLUTIONS · CONCEPT TO EXECUTION
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-black uppercase text-[#2C1E16] leading-[1.04] tracking-[-0.03em] mb-4 sm:mb-5">
                OUR <span className="text-[#9C5427]">SERVICES</span> &amp; FULL DISCIPLINE CATALOG.
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-[#5C534A] leading-relaxed max-w-2xl">
                We provide end-to-end interior solutions — structured across all <strong>7 core service pillars</strong> from our portfolio, complete with multi-view 2D layouts, 3D designs, real execution photography, our 7-step process, and trusted brand partners.
              </p>
            </div>

            {/* Portfolio Stats Strip */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-white border border-[#2C1E16]/8">
                <span className="text-2xl sm:text-3xl font-black text-[#9C5427]">7</span>
                <span className="block text-[10px] sm:text-[11px] uppercase tracking-wider font-bold text-[#5C534A] mt-0.5">
                  Core Service Pillars
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-[#2C1E16]/8">
                <span className="text-2xl sm:text-3xl font-black text-[#2C1E16]">
                  {PORTFOLIO_SERVICES.length}
                </span>
                <span className="block text-[10px] sm:text-[11px] uppercase tracking-wider font-bold text-[#5C534A] mt-0.5">
                  Photo Galleries
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-[#2C1E16]/8">
                <span className="text-2xl sm:text-3xl font-black text-[#2C1E16]">7-Step</span>
                <span className="block text-[10px] sm:text-[11px] uppercase tracking-wider font-bold text-[#5C534A] mt-0.5">
                  Turnkey Process
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-[#2C1E16]/8">
                <span className="text-2xl sm:text-3xl font-black text-[#9C5427]">
                  {SERVICE_PARTNERS.length}
                </span>
                <span className="block text-[10px] sm:text-[11px] uppercase tracking-wider font-bold text-[#5C534A] mt-0.5">
                  Service Partners
                </span>
              </div>
            </div>
          </div>

          {/* =============================================================== */}
          {/* 2. COMPLETE 7-PILLAR PORTFOLIO MATRIX (Matches PDF Page 03)      */}
          {/* =============================================================== */}
          <section id="service-pillars" className="mb-16 sm:mb-20 scroll-mt-28">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-7">
              <div>
                <span className="text-[11px] uppercase tracking-[0.22em] font-bold text-[#9C5427]">
                  COMPLETE SCOPE OVERVIEW
                </span>
                <h2 className="text-2xl sm:text-3xl font-black uppercase text-[#2C1E16] tracking-tight mt-1">
                  7 Detailed Service Pillars
                </h2>
              </div>
              <a
                href="#residential-interior-design"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9C5427] hover:text-[#2C1E16] transition-colors"
              >
                <span>Jump to Photo Galleries</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {SERVICE_PILLARS.map((pillar) => (
                <a
                  key={pillar.id}
                  href={pillar.targetHref}
                  className="group bg-white rounded-2xl border border-[#2C1E16]/10 shadow-[0_6px_24px_rgba(26,24,21,0.04)] hover:shadow-[0_18px_40px_rgba(26,24,21,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  <div className="p-5 pb-4">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3">
                        <span className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#9C5427]/20 flex items-center justify-center flex-shrink-0">
                          {renderPillarIcon(pillar.icon)}
                        </span>
                        <div>
                          <span className="block text-[10px] font-mono font-bold text-[#9C5427] tracking-wider">
                            {pillar.number}
                          </span>
                          <h3 className="text-sm sm:text-[15px] font-black uppercase tracking-tight leading-tight text-[#2C1E16] group-hover:text-[#9C5427] transition-colors">
                            {pillar.title}{' '}
                            <span className="text-[#9C5427]">{pillar.accentWord}</span>
                          </h3>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#7D6858] group-hover:text-[#9C5427] flex-shrink-0 mt-1 transition-colors" />
                    </div>

                    <ul className="space-y-1.5 border-t border-[#2C1E16]/8 pt-3">
                      {pillar.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-[#4A423A] leading-snug"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#9C5427] flex-shrink-0 mt-1.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="w-full aspect-[16/9] bg-[#1A1815] overflow-hidden">
                    <img
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </a>
              ))}

              {/* 8th Card: End-to-End Turnkey Projects Highlight (Matches PDF Page 03 Bottom Banner!) */}
              <div className="bg-[#1A1815] text-white rounded-2xl p-6 flex flex-col justify-between shadow-xl border border-[#2C1E16]">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#9C5427]/20 border border-[#9C5427]/50 flex items-center justify-center text-[#E7A97C] mb-4">
                    <KeyRound className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E7A97C]">
                    SINGLE-POINT DELIVERY
                  </span>
                  <h3 className="text-xl font-black uppercase tracking-tight leading-tight mt-1 mb-3">
                    End-to-End Turnkey Projects
                  </h3>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed mb-5">
                    We manage everything — from initial idea to final handover, ensuring quality, timelines, and execution are handled seamlessly.
                  </p>

                  <ul className="space-y-2 border-t border-white/10 pt-4">
                    {[
                      'Client-focused approach',
                      'Modern & practical designs',
                      'Transparent itemized pricing',
                      'On-time guaranteed delivery',
                      'Strong attention to detail',
                    ].map((pt) => (
                      <li
                        key={pt}
                        className="flex items-center gap-2 text-xs text-white/90 font-medium"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#E7A97C] flex-shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#consultation"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#9C5427] hover:bg-[#B86733] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </section>

          {/* =============================================================== */}
          {/* 3. DIVISION FILTER PILLS & QUICK CATEGORY JUMP                  */}
          {/* =============================================================== */}
          <div className="bg-white rounded-3xl border border-[#2C1E16]/8 p-4 sm:p-5 mb-12 sm:mb-14 shadow-xs">
            <div className="flex flex-wrap items-center gap-2.5 pb-4 border-b border-[#2C1E16]/8">
              <button
                type="button"
                onClick={() => setSelectedDivision('all')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wide whitespace-nowrap transition-all cursor-pointer ${
                  selectedDivision === 'all'
                    ? 'bg-[#2C1E16] text-white shadow-sm'
                    : 'bg-[#FAF7F2] text-[#5C534A] hover:bg-[#F2ECE4] hover:text-[#2C1E16]'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>All Galleries ({PORTFOLIO_SERVICES.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedDivision('residential')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wide whitespace-nowrap transition-all cursor-pointer ${
                  selectedDivision === 'residential'
                    ? 'bg-[#9C5427] text-white shadow-sm'
                    : 'bg-[#FAF7F2] text-[#5C534A] hover:bg-[#F2ECE4] hover:text-[#2C1E16]'
                }`}
              >
                <HomeIcon className="w-4 h-4" />
                <span>1. Residential ({RESIDENTIAL_SERVICES.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedDivision('commercial')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wide whitespace-nowrap transition-all cursor-pointer ${
                  selectedDivision === 'commercial'
                    ? 'bg-[#9C5427] text-white shadow-sm'
                    : 'bg-[#FAF7F2] text-[#5C534A] hover:bg-[#F2ECE4] hover:text-[#2C1E16]'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>2. Commercial ({COMMERCIAL_SERVICES.length})</span>
              </button>
            </div>

            <div className="pt-3.5 flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#7D6858] mr-1">
                Quick Jump:
              </span>
              {(selectedDivision === 'residential'
                ? RESIDENTIAL_SERVICES
                : selectedDivision === 'commercial'
                ? COMMERCIAL_SERVICES
                : PORTFOLIO_SERVICES
              ).map((srv) => (
                <a
                  key={srv.id}
                  href={`#${srv.slug}`}
                  className="px-3 py-1 rounded-full bg-[#FAF7F2] hover:bg-[#9C5427] text-[#2C1E16] hover:text-white text-[11px] font-medium border border-[#2C1E16]/8 transition-colors"
                >
                  {srv.shortTitle}
                </a>
              ))}
            </div>
          </div>

          {/* =============================================================== */}
          {/* 4. DIVISION 01: RESIDENTIAL INTERIOR DESIGN (7 GALLERIES)       */}
          {/* =============================================================== */}
          {showResidential && (
            <section id="residential-interior-design" className="mb-16 sm:mb-24 scroll-mt-28">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 mb-8 border-b-2 border-[#9C5427]/25">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#9C5427] text-white text-xs font-mono font-bold">
                      {resMeta.number}
                    </span>
                    <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#9C5427]">
                      {resMeta.subtitle}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#2C1E16] tracking-tight">
                    1. {resMeta.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#5C534A] mt-2 leading-relaxed">
                    {resMeta.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 self-start md:self-end text-xs font-bold uppercase tracking-wider text-[#2C1E16] bg-white px-4 py-2 rounded-full border border-[#2C1E16]/10">
                  <HomeIcon className="w-4 h-4 text-[#9C5427]" />
                  <span>{RESIDENTIAL_SERVICES.length} Residential Categories</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                {RESIDENTIAL_SERVICES.map((srv, idx) => (
                  <ServiceCategoryCard
                    key={srv.id}
                    service={srv}
                    index={idx}
                    onOpenDetail={(service, mediaIndex) =>
                      setModalState({ service, mediaIndex })
                    }
                  />
                ))}
              </div>
            </section>
          )}

          {/* =============================================================== */}
          {/* 5. DIVISION 02: COMMERCIAL INTERIOR DESIGN (10 GALLERIES)       */}
          {/* =============================================================== */}
          {showCommercial && (
            <section id="commercial-interior-design" className="scroll-mt-28">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 mb-8 border-b-2 border-[#9C5427]/25">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#9C5427] text-white text-xs font-mono font-bold">
                      {comMeta.number}
                    </span>
                    <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#9C5427]">
                      {comMeta.subtitle}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#2C1E16] tracking-tight">
                    2. {comMeta.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#5C534A] mt-2 leading-relaxed">
                    {comMeta.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 self-start md:self-end text-xs font-bold uppercase tracking-wider text-[#2C1E16] bg-white px-4 py-2 rounded-full border border-[#2C1E16]/10">
                  <Building2 className="w-4 h-4 text-[#9C5427]" />
                  <span>{COMMERCIAL_SERVICES.length} Commercial Categories</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                {COMMERCIAL_SERVICES.map((srv, idx) => (
                  <ServiceCategoryCard
                    key={srv.id}
                    service={srv}
                    index={idx}
                    onOpenDetail={(service, mediaIndex) =>
                      setModalState({ service, mediaIndex })
                    }
                  />
                ))}
              </div>
            </section>
          )}

          {/* =============================================================== */}
          {/* 6. OUR 7-STEP PROCESS (Matches PDF Page 10 / Slide 19)          */}
          {/* =============================================================== */}
          <section id="our-process" className="mt-20 sm:mt-24 scroll-mt-28">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="text-[11px] uppercase tracking-[0.22em] font-bold text-[#9C5427]">
                A SEAMLESS JOURNEY · EXCEPTIONAL RESULTS
              </span>
              <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#2C1E16] tracking-tight mt-2">
                Our <span className="text-[#9C5427]">7-Step</span> Process
              </h2>
              <p className="text-sm sm:text-base text-[#5C534A] mt-2">
                From concept to completion, we keep every stage transparent, structured, and stress-free.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
              {DETAILED_PROCESS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="bg-white rounded-2xl border border-[#2C1E16]/10 p-5 flex flex-col items-start shadow-xs hover:border-[#9C5427]/40 hover:shadow-md transition-all"
                >
                  <span className="px-2.5 py-1 rounded-full bg-[#9C5427] text-white text-[11px] font-mono font-bold mb-3">
                    {step.number}
                  </span>
                  <h3 className="text-xs sm:text-[13px] font-black uppercase tracking-tight text-[#2C1E16] leading-snug mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#5C534A] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* =============================================================== */}
          {/* 7. SERVICE PARTNERS (Matches PDF Page 09 / Slide 18)            */}
          {/* =============================================================== */}
          <section id="service-partners" className="mt-16 sm:mt-20 scroll-mt-28">
            <div className="bg-white rounded-[32px] border border-[#2C1E16]/10 p-7 sm:p-10 lg:p-12 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.22em] font-bold text-[#9C5427]">
                    STRONG PARTNERSHIPS · SUPERIOR SPACES
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black uppercase text-[#2C1E16] tracking-tight mt-1">
                    Trusted Service Partners
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-[#5C534A] max-w-md">
                  We collaborate with India&apos;s most trusted material, hardware, lighting, and sanitaryware brands for lasting quality.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
                {SERVICE_PARTNERS.map((brand) => (
                  <div
                    key={brand.name}
                    title={`${brand.name} — ${brand.category}`}
                    className="rounded-2xl bg-white border border-[#2C1E16]/10 p-3 flex flex-col items-center justify-center h-28 shadow-2xs hover:border-[#9C5427]/45 hover:shadow-md transition-all"
                  >
                    <div className="w-full h-16 flex items-center justify-center">
                      <img
                        src={brand.logo}
                        alt={`${brand.name} logo`}
                        loading="lazy"
                        className="max-w-full max-h-full w-auto h-auto object-contain"
                      />
                    </div>
                    <span className="block text-[9px] uppercase tracking-wider font-semibold text-[#7D6858] mt-1">
                      {brand.category}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* =============================================================== */}
          {/* 8. STUDIO TRUST & TURNKEY GUARANTEES BAR                         */}
          {/* =============================================================== */}
          <div className="mt-16 sm:mt-20 p-8 sm:p-12 rounded-[32px] sm:rounded-[40px] bg-[#2C1E16] text-white">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0 text-[#C49B7E]">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-base sm:text-lg uppercase tracking-tight">
                    45-Day Handover
                  </h3>
                  <p className="text-xs sm:text-sm text-white/70 mt-1 leading-relaxed">
                    Committed residential turnaround with structured milestones and dedicated site supervision.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0 text-[#C49B7E]">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-base sm:text-lg uppercase tracking-tight">
                    10-Year Warranty
                  </h3>
                  <p className="text-xs sm:text-sm text-white/70 mt-1 leading-relaxed">
                    Long-term warranty on modular carcasses, hardware fittings, and precision craftsmanship.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0 text-[#C49B7E]">
                  <Ruler className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-base sm:text-lg uppercase tracking-tight">
                    2D &amp; 3D Precision
                  </h3>
                  <p className="text-xs sm:text-sm text-white/70 mt-1 leading-relaxed">
                    Detailed CAD layouts, multi-angle 3D renders, and itemized BOQs before site execution.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0 text-[#C49B7E]">
                  <Compass className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-base sm:text-lg uppercase tracking-tight">
                    Vastu &amp; Climate Flow
                  </h3>
                  <p className="text-xs sm:text-sm text-white/70 mt-1 leading-relaxed">
                    Engineered for Odisha&apos;s tropical climate, natural airflow, and directional harmony.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* =============================================================== */}
          {/* 9. BOOK A CONSULTATION DIRECTLY ON SERVICES PAGE                 */}
          {/* =============================================================== */}
          <div
            id="consultation"
            className="mt-16 sm:mt-20 p-8 sm:p-12 lg:p-16 rounded-[32px] sm:rounded-[40px] bg-white border border-[#2C1E16]/8 shadow-xl scroll-mt-28"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5 space-y-5">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-[1.5px] bg-[#9C5427]" />
                  <span className="text-xs uppercase tracking-widest font-bold text-[#9C5427]">
                    START YOUR PROJECT
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-black uppercase text-[#2C1E16] tracking-tight leading-tight">
                  SCHEDULE A COMPLIMENTARY SITE VISIT &amp; 3D ESTIMATE.
                </h2>
                <p className="text-sm sm:text-base text-[#5C534A] leading-relaxed">
                  Our principal designers will visit your residence or commercial site across Bhubaneswar, Cuttack, Puri, or anywhere in Odisha, take measurements, and prepare a tailored 2D/3D proposal.
                </p>

                <div className="pt-2 space-y-3 text-sm text-[#2C1E16] font-semibold">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#9C5427]" />
                    <span>Free on-site measurement &amp; spatial assessment</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#9C5427]" />
                    <span>Transparent package pricing &amp; 2D/3D layout concept</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#9C5427]" />
                    <span>Instant consultation via call: +91 75040 41040</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                {submitSuccess ? (
                  <div className="p-8 rounded-2xl bg-[#FAF7F2] border border-[#2C1E16]/10 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-[#9C5427] text-white flex items-center justify-center mx-auto shadow-md">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-black uppercase text-[#2C1E16]">
                      Consultation Request Received!
                    </h3>
                    <p className="text-sm text-[#5C534A] max-w-md mx-auto">
                      Thank you! Our principal architect will contact you within 2 business hours to schedule your site visit.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitSuccess(false)}
                      className="px-6 py-2.5 rounded-full bg-[#2C1E16] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#9C5427] transition-colors cursor-pointer"
                    >
                      Book Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase tracking-wider font-bold text-[#2C1E16] mb-1.5">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Ashutosh Mohanty"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#2C1E16]/15 text-sm focus:outline-none focus:border-[#9C5427] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider font-bold text-[#2C1E16] mb-1.5">
                          Phone Number (WhatsApp) *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#2C1E16]/15 text-sm focus:outline-none focus:border-[#9C5427] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase tracking-wider font-bold text-[#2C1E16] mb-1.5">
                          Email Address
                        </label>
                        <input
                          type="email"
                          placeholder="name@example.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#2C1E16]/15 text-sm focus:outline-none focus:border-[#9C5427] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider font-bold text-[#2C1E16] mb-1.5">
                          Service Category Interested In
                        </label>
                        <select
                          value={formData.service}
                          onChange={(e) =>
                            setFormData({ ...formData, service: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#2C1E16]/15 text-sm focus:outline-none focus:border-[#9C5427] transition-colors"
                        >
                          <optgroup label="1. Residential Interior Services">
                            {RESIDENTIAL_SERVICES.map((s) => (
                              <option key={s.id} value={s.title}>
                                {s.title}
                              </option>
                            ))}
                          </optgroup>
                          <optgroup label="2. Commercial Interior Services">
                            {COMMERCIAL_SERVICES.map((s) => (
                              <option key={s.id} value={s.title}>
                                {s.title}
                              </option>
                            ))}
                          </optgroup>
                          <optgroup label="3. Specialized & Turnkey Disciplines">
                            <option value="Design & Planning (2D/3D)">
                              Design &amp; Planning (2D/3D)
                            </option>
                            <option value="Execution & Turnkey Projects">
                              Execution &amp; Turnkey Projects
                            </option>
                            <option value="Custom Furniture & Detail Work">
                              Custom Furniture &amp; Detail Work
                            </option>
                            <option value="Lighting & Styling">
                              Lighting &amp; Styling
                            </option>
                            <option value="Vastu & Renovation Makeover">
                              Vastu &amp; Renovation Makeover
                            </option>
                          </optgroup>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider font-bold text-[#2C1E16] mb-1.5">
                        Property Details &amp; Requirements
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Tell us about your home, villa, restaurant, office, hotel, hospital, showroom, salon, school, or commercial project..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#2C1E16]/15 text-sm focus:outline-none focus:border-[#9C5427] transition-colors resize-none"
                      />
                    </div>

                    {submitError && (
                      <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                        {submitError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl bg-[#9C5427] hover:bg-[#85451D] text-white font-bold text-xs uppercase tracking-widest shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <span>Submitting Request...</span>
                      ) : (
                        <>
                          <span>Request Free Site Visit &amp; Quote</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <ServiceDetailModal
        service={modalState?.service || null}
        initialMediaIndex={modalState?.mediaIndex || 0}
        onClose={() => setModalState(null)}
        onBookService={handleBookFromModal}
      />

      <Footer />
    </div>
  );
}

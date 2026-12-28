'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServiceCategoryCard from '@/components/ServiceCategoryCard';
import ServiceDetailModal from '@/components/ServiceDetailModal';
import {
  PORTFOLIO_SERVICES,
  RESIDENTIAL_SERVICES,
  COMMERCIAL_SERVICES,
  SERVICE_DIVISIONS,
  PortfolioServiceCategory,
  ServiceDivision,
} from '@/lib/services-data';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Ruler,
  Compass,
  Home as HomeIcon,
  Building2,
  Layers,
} from 'lucide-react';

export default function ServicesPage() {
  const [selectedDivision, setSelectedDivision] = useState<'all' | ServiceDivision>('all');
  const [modalState, setModalState] = useState<{
    service: PortfolioServiceCategory;
    mediaIndex: number;
  } | null>(null);

  // Form submission state for quick consultation on services page
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Modular Kitchen Design',
    location: 'Bhubaneswar',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const totalMediaCount = PORTFOLIO_SERVICES.reduce(
    (sum, item) => sum + item.media.length,
    0
  );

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
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSubmitSuccess(true);
        setFormData({
          name: '',
          phone: '',
          email: '',
          service: 'Modular Kitchen Design',
          location: 'Bhubaneswar',
          message: '',
        });
      }
    } catch (err) {
      console.error('Submission failed', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resMeta = SERVICE_DIVISIONS[0];
  const comMeta = SERVICE_DIVISIONS[1];

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2C1E16] flex flex-col font-sans">
      {/* 1. Global Navigation */}
      <Navbar />

      <main className="flex-1 w-full pt-28 sm:pt-36 pb-20 sm:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* =============================================================== */}
          {/* 2. SERVICES EDITORIAL HEADER                                     */}
          {/* =============================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 sm:mb-12">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2.5 mb-3 sm:mb-4">
                <span className="w-8 h-[1.5px] bg-[#9C5427]" />
                <span className="text-xs sm:text-sm uppercase tracking-[0.22em] font-semibold text-[#7D6858]">
                  KALYAN DESIGN STUDIO · PORTFOLIO SERVICES
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black uppercase text-[#2C1E16] leading-[1.04] tracking-[-0.03em] mb-4 sm:mb-5">
                RESIDENTIAL &amp; COMMERCIAL INTERIOR SERVICES.
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-[#5C534A] leading-relaxed max-w-2xl">
                Every service category from our portfolio — presented with multiple real-project photographs, multi-angle 3D renders, and 2D floor plan layouts so you can visualize every detail with clarity.
              </p>
            </div>

            {/* Portfolio Stats Strip */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-white border border-[#2C1E16]/8">
                <span className="text-2xl sm:text-3xl font-black text-[#9C5427]">15</span>
                <span className="block text-[10px] sm:text-[11px] uppercase tracking-wider font-bold text-[#5C534A] mt-0.5">
                  Service Categories
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-[#2C1E16]/8">
                <span className="text-2xl sm:text-3xl font-black text-[#2C1E16]">
                  {totalMediaCount}+
                </span>
                <span className="block text-[10px] sm:text-[11px] uppercase tracking-wider font-bold text-[#5C534A] mt-0.5">
                  2D, 3D &amp; Real Views
                </span>
              </div>
            </div>
          </div>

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
                <span>All Categories ({PORTFOLIO_SERVICES.length})</span>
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
                <span>1. Residential Interior Design ({RESIDENTIAL_SERVICES.length})</span>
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
                <span>2. Commercial Interior Design ({COMMERCIAL_SERVICES.length})</span>
              </button>
            </div>

            {/* Quick Jump Chips */}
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
          {/* 4. DIVISION 01: RESIDENTIAL INTERIOR DESIGN (7 CATEGORIES)      */}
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
          {/* 5. DIVISION 02: COMMERCIAL INTERIOR DESIGN (8 CATEGORIES)       */}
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
          {/* 6. STUDIO TRUST & TURNKEY GUARANTEES BAR                         */}
          {/* =============================================================== */}
          <div className="mt-16 sm:mt-24 p-8 sm:p-12 rounded-[32px] sm:rounded-[40px] bg-[#2C1E16] text-white">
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
          {/* 7. BOOK A CONSULTATION DIRECTLY ON SERVICES PAGE                 */}
          {/* =============================================================== */}
          <div
            id="consultation"
            className="mt-16 sm:mt-24 p-8 sm:p-12 lg:p-16 rounded-[32px] sm:rounded-[40px] bg-white border border-[#2C1E16]/8 shadow-xl scroll-mt-28"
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
                          <optgroup label="1. Residential Interior Design">
                            {RESIDENTIAL_SERVICES.map((s) => (
                              <option key={s.id} value={s.title}>
                                {s.title}
                              </option>
                            ))}
                          </optgroup>
                          <optgroup label="2. Commercial Interior Design">
                            {COMMERCIAL_SERVICES.map((s) => (
                              <option key={s.id} value={s.title}>
                                {s.title}
                              </option>
                            ))}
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
                        placeholder="Tell us about your home, villa, restaurant, office, hotel, salon, school, or commercial project..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#2C1E16]/15 text-sm focus:outline-none focus:border-[#9C5427] transition-colors resize-none"
                      />
                    </div>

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

      {/* =================================================================== */}
      {/* 8. FULL MULTI-VIEW LIGHTBOX MODAL                                   */}
      {/* =================================================================== */}
      <ServiceDetailModal
        service={modalState?.service || null}
        initialMediaIndex={modalState?.mediaIndex || 0}
        onClose={() => setModalState(null)}
        onBookService={handleBookFromModal}
      />

      {/* 9. Global Footer */}
      <Footer />
    </div>
  );
}

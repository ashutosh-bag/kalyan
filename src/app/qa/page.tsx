'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FAQS } from '@/lib/data';
import {
  ChevronDown,
  Search,
  PhoneCall,
  ArrowRight,
  HelpCircle,
  Sparkles,
  CheckCircle2,
  X,
} from 'lucide-react';

type QaCategory =
  | 'all'
  | 'general'
  | 'pricing'
  | 'design'
  | 'execution'
  | 'commercial';

interface QaItem {
  id: string;
  category: Exclude<QaCategory, 'all'>;
  question: string;
  answer: string;
}

const QA_CATEGORIES: { id: QaCategory; label: string }[] = [
  { id: 'all', label: 'All Questions' },
  { id: 'general', label: 'General & Basics' },
  { id: 'pricing', label: 'Pricing & Packages' },
  { id: 'design', label: '2D, 3D & Process' },
  { id: 'execution', label: 'Materials & Warranty' },
  { id: 'commercial', label: 'Commercial Projects' },
];

const ALL_QA_ITEMS: QaItem[] = [
  // Reuse the studio's existing 5 core FAQs from data.ts
  ...FAQS.map((faq) => ({
    id: faq.id,
    category: 'general' as const,
    question: faq.question,
    answer: faq.answer,
  })),
  {
    id: 'qa-locations',
    category: 'general',
    question: 'Which cities and districts does Kalyan Design Studio serve?',
    answer:
      'Our flagship studio is located at Baragada, Puri-NH Bypass, Bhubaneswar, and we take on residential and commercial turnkey projects across Bhubaneswar, Cuttack, Puri, Koraput, Sundargarh, and all major districts of Odisha.',
  },
  {
    id: 'qa-site-visit',
    category: 'general',
    question: 'How do I book a consultation or free site visit?',
    answer:
      'You can schedule a complimentary site visit directly from our Contact or Services pages, or call/WhatsApp us on +91 75040 41040. Our design team visits your property, takes accurate measurements, understands your vision, and prepares an initial concept and estimate.',
  },
  {
    id: 'qa-packages',
    category: 'pricing',
    question: 'What are your starting home interior package prices?',
    answer:
      'Our transparent turnkey apartment packages start at Rs. 3.5 Lakh for 1 BHK Complete Interior, Rs. 4.5 Lakh for 2 BHK Luxury Interior, and Rs. 5.6 Lakh for 3 BHK Royal Interior — each covering modular kitchen (3 basket, 2 tandem, 1 bottle pullout, chimney), wardrobes, TV unit, false ceiling, and complimentary design consultancy. Villas, duplexes, and commercial spaces are quoted based on exact scope.',
  },
  {
    id: 'qa-hidden-costs',
    category: 'pricing',
    question: 'Are there any hidden charges or surprise cost escalations?',
    answer:
      'No. Before site work begins, we share a detailed itemized Bill of Quantities (BOQ) specifying exact plywood grades, hardware brands, finishes, and timelines. Every change or optional upgrade is approved by you in writing before execution.',
  },
  {
    id: 'qa-budget-custom',
    category: 'pricing',
    question: 'Can I customize a package to fit my exact budget and room priorities?',
    answer:
      'Absolutely. You can mix and match finishes, adjust modular kitchen accessories, prioritize specific rooms first (like kitchen, living room, and master bedroom), or choose between basic, premium, and luxury material tiers to fit your budget comfortably.',
  },
  {
    id: 'qa-7-steps',
    category: 'design',
    question: 'What is Kalyan Design Studio’s complete step-by-step workflow?',
    answer:
      'We follow a structured 7-step process from start to finish: (01) Consultation & Brief, (02) Concept & Design (2D/3D), (03) Planning & Itemized Estimation, (04) Execution & On-Site Project Management, (05) Finishing & Modular Installation, (06) Multi-Point Quality Check & Review, and (07) Handover & Aftercare Support.',
  },
  {
    id: 'qa-2d-3d',
    category: 'design',
    question: 'Will I see 2D layouts and 3D designs before work starts on site?',
    answer:
      'Yes. Every project starts with millimeter-accurate 2D floor plans and furniture zoning, followed by photorealistic multi-angle 3D interior renders (and exterior 3D front elevations where applicable). You can review lighting, colors, veneers, and layouts with 100% clarity before fabrication begins.',
  },
  {
    id: 'qa-vastu',
    category: 'design',
    question: 'Do you provide Vastu-compliant house and interior planning?',
    answer:
      'Yes. On request, our core house planning and interior layout team integrates Vastu-aligned room zoning, pooja mandir placement, kitchen direction, and natural tropical cross-ventilation suited to Odisha’s climate.',
  },
  {
    id: 'qa-front-elevation',
    category: 'design',
    question: 'Do you design exterior front elevations and full core house plans?',
    answer:
      'Yes — alongside interior design, we offer complete Core House Design (2D CAD blueprints and 3D isometric cutaway layouts) and Front Elevation Design in modern minimalist, contemporary luxury, symmetrical, and multi-storey styles with daytime and dusk lighting renders.',
  },
  {
    id: 'qa-timeline',
    category: 'execution',
    question: 'How long does it take to complete a residential interior project?',
    answer:
      'Depending on property size and customization scope, modular kitchens and bedrooms take 15–30 days, standard apartment turnkey projects target a 45-day handover, and larger duplexes, villas, or commercial build-outs generally complete within 45–90 days.',
  },
  {
    id: 'qa-brands',
    category: 'execution',
    question: 'Which material, hardware, lighting, and bath brands do you use?',
    answer:
      'We partner with 20 trusted manufacturers including Greenply, CenturyPly, Sylvánply, and Fevicol (plywood & bonding); Häfele, Hettich, Ebco, Godrej, and KAFF (hardware & kitchen appliances); Legrand, Schneider Electric, Anchor by Panasonic, Polycab, and Philips Lighting (electricals & LEDs); and Jaquar, Cera, Asian Paints, Saint-Gobain, Tata Pravesh, and UltraTech Cement.',
  },
  {
    id: 'qa-warranty',
    category: 'execution',
    question: 'What warranty and aftercare support do you provide after handover?',
    answer:
      'We offer up to 10-year carcass durability warranty on modular woodwork and marine-ply systems (along with manufacturer warranties on branded hardware, fittings, and appliances), plus dedicated post-handover aftercare support.',
  },
  {
    id: 'qa-renovation',
    category: 'execution',
    question: 'Do you handle renovations and old home makeovers, not just new flats?',
    answer:
      'Yes. We execute complete bare-shell to handover projects as well as full renovations and before-after makeovers — covering civil work, electrical rewiring, plumbing, flooring, false ceilings, painting, custom carpentry, and final styling.',
  },
  {
    id: 'qa-commercial-types',
    category: 'commercial',
    question: 'What types of commercial interior projects do you undertake?',
    answer:
      'Our commercial division designs and builds Restaurants & Cafés, Spas & Wellness Centers, Salons & Parlours, Hotels & Hospitality Spaces, Corporate Offices & Cabins, Hospitals & Clinics, Car/Bike/Jewellery Showrooms & Retail Shops, Schools & Libraries, Industrial Lofts & Experience Centers, and bespoke Reception Areas.',
  },
  {
    id: 'qa-commercial-brand',
    category: 'commercial',
    question: 'How do you handle timelines and brand identity for commercial sites?',
    answer:
      'We combine ergonomic workflow planning, high-traffic durable finishes, acoustic ceilings, and custom brand-aligned lighting/signage — backed by a dedicated site supervisor and clear milestone tracking so your business opens on schedule.',
  },
];

export default function QaPage() {
  const [selectedCategory, setSelectedCategory] = useState<QaCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openIds, setOpenIds] = useState<string[]>(['faq-01', 'qa-packages', 'qa-2d-3d']);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_QA_ITEMS.filter((item) => {
      const catMatch = selectedCategory === 'all' || item.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const expandAll = () => {
    setOpenIds(filteredItems.map((i) => i.id));
  };

  const collapseAll = () => {
    setOpenIds([]);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2C1E16] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 w-full pt-28 sm:pt-36 pb-20 sm:pb-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Editorial Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <div className="flex items-center justify-center gap-2.5 mb-3">
              <span className="w-7 h-[1.5px] bg-[#9C5427]" />
              <span className="text-xs uppercase tracking-[0.24em] font-bold text-[#9C5427]">
                HELP CENTER &bull; Q&amp;A
              </span>
              <span className="w-7 h-[1.5px] bg-[#9C5427]" />
            </div>

            <h1 className="text-3xl sm:text-5xl font-black uppercase text-[#2C1E16] tracking-tight leading-[1.05] mb-4">
              QUESTIONS &amp; <span className="text-[#9C5427]">ANSWERS.</span>
            </h1>

            <p className="text-sm sm:text-base text-[#5C534A] leading-relaxed">
              Everything you need to know about Kalyan Design Studio — from packages, pricing, 2D/3D designs, and Vastu planning to materials, timelines, warranties, and commercial execution.
            </p>
          </div>

          {/* Search & Category Controls */}
          <div className="bg-white rounded-3xl border border-[#2C1E16]/10 p-4 sm:p-6 shadow-xs mb-8 sm:mb-10 space-y-4">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#7D6858] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions (e.g. price, kitchen, warranty, Vastu, hotel, timeline)..."
                aria-label="Search questions and answers"
                className="w-full pl-11 pr-10 py-3 rounded-2xl bg-[#FAF7F2] border border-[#2C1E16]/12 text-sm text-[#2C1E16] placeholder:text-[#8A7D70] focus:outline-none focus:border-[#9C5427] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#7D6858] hover:text-[#2C1E16] hover:bg-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Filter Pills + Expand/Collapse */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {QA_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-3.5 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        active
                          ? 'bg-[#2C1E16] text-white shadow-xs'
                          : 'bg-[#FAF7F2] text-[#5C534A] border border-[#2C1E16]/10 hover:border-[#9C5427] hover:text-[#9C5427]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider flex-shrink-0">
                <button
                  type="button"
                  onClick={expandAll}
                  className="text-[#9C5427] hover:underline cursor-pointer"
                >
                  Expand All
                </button>
                <span className="text-[#2C1E16]/25">|</span>
                <button
                  type="button"
                  onClick={collapseAll}
                  className="text-[#5C534A] hover:text-[#2C1E16] hover:underline cursor-pointer"
                >
                  Collapse All
                </button>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between gap-2 mb-4 px-1 text-xs font-semibold text-[#7D6858]">
            <span>
              Showing {filteredItems.length} {filteredItems.length === 1 ? 'answer' : 'answers'}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#9C5427]">
              <Sparkles className="w-3.5 h-3.5" />
              Updated for 2026
            </span>
          </div>

          {/* Accordion List */}
          {filteredItems.length > 0 ? (
            <div className="space-y-3.5">
              {filteredItems.map((item, idx) => {
                const isOpen = openIds.includes(item.id);
                const catLabel =
                  QA_CATEGORIES.find((c) => c.id === item.category)?.label || 'General';
                return (
                  <div
                    key={item.id}
                    className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
                      isOpen
                        ? 'border-[#9C5427]/45 shadow-[0_10px_30px_rgba(44,30,22,0.08)]'
                        : 'border-[#2C1E16]/10 shadow-2xs hover:border-[#9C5427]/30'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-start justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className="text-[10px] font-mono font-bold text-[#9C5427]">
                            Q{String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="text-[10px] uppercase tracking-wider font-bold text-[#7D6858] bg-[#FAF7F2] px-2 py-0.5 rounded-full border border-[#2C1E16]/8">
                            {catLabel}
                          </span>
                        </div>
                        <h2 className="text-sm sm:text-base font-bold text-[#2C1E16] leading-snug">
                          {item.question}
                        </h2>
                      </div>

                      <span
                        className={`mt-1 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                          isOpen
                            ? 'bg-[#9C5427] text-white rotate-180'
                            : 'bg-[#FAF7F2] text-[#2C1E16]'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
                        <div className="pt-3 border-t border-[#2C1E16]/8 text-sm text-[#5C534A] leading-relaxed">
                          {item.answer}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-[#2C1E16]/10 p-10 text-center space-y-3">
              <HelpCircle className="w-10 h-10 text-[#9C5427] mx-auto" />
              <h2 className="text-lg font-black uppercase text-[#2C1E16]">
                No matching question found
              </h2>
              <p className="text-sm text-[#5C534A]">
                Try a different keyword or reach out directly — our team will gladly answer your specific question.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="px-5 py-2 rounded-full bg-[#2C1E16] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#9C5427] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Bottom Direct Support CTA */}
          <div className="mt-14 sm:mt-16 p-7 sm:p-10 rounded-[30px] bg-[#2C1E16] text-white flex flex-col md:flex-row md:items-center md:justify-between gap-6 shadow-xl">
            <div className="space-y-2 max-w-xl">
              <span className="text-[11px] uppercase tracking-[0.22em] font-bold text-[#E7A97C]">
                STILL HAVE A QUESTION?
              </span>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
                Speak Directly With Our Design Team.
              </h2>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs text-white/80">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#E7A97C]" />
                  Free site visit &amp; estimate
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#E7A97C]" />
                  Mon–Sat, 10 AM – 8 PM
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-shrink-0">
              <a
                href="tel:+917504041040"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4 text-[#E7A97C]" />
                <span>+91 75040 41040</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#9C5427] hover:bg-[#B86733] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-colors whitespace-nowrap"
              >
                <span>Ask Us / Book Visit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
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
  { id: 'general', label: 'General' },
  { id: 'pricing', label: 'Pricing & Packages' },
  { id: 'design', label: 'Design & Process' },
  { id: 'execution', label: 'Materials & Warranty' },
  { id: 'commercial', label: 'Commercial Projects' },
];

const ALL_QA_ITEMS: QaItem[] = [
  // Section 2 · General (Q01–Q07)
  {
    id: 'q01',
    category: 'general',
    question: 'What does an interior designer do?',
    answer:
      'An interior designer plans how a space is used and how it looks: the layout, storage, furniture, materials, colours, lighting and finishes. At Kalyan Design Studio we also build everything we design, so you get one team from plan to handover.',
  },
  {
    id: 'q02',
    category: 'general',
    question: 'Why should I hire an interior designer instead of a local carpenter?',
    answer:
      'A carpenter builds what you describe; a designer plans the whole home first, shows it in 3D, fixes a budget in an itemised BOQ and coordinates civil, electrical, ceiling and carpentry work. You avoid mismatched rooms, wasted space and surprise costs.',
  },
  {
    id: 'q03',
    category: 'general',
    question: 'What are the 7 elements of interior design?',
    answer:
      'Space, line, form, light, colour, texture and pattern. We balance all seven so a room feels open, comfortable and easy to live in.',
  },
  {
    id: 'q04',
    category: 'general',
    question: 'Does interior design include furniture?',
    answer:
      'Yes. Our packages include built-in furniture such as modular kitchens, wardrobes and TV units. Loose furniture like sofas, beds and dining sets can be designed and supplied on request and is quoted separately.',
  },
  {
    id: 'q05',
    category: 'general',
    question: 'Which cities and districts do you serve?',
    answer:
      'We visit sites in Bhubaneswar, Cuttack and Puri, and take projects in Khordha, Jatni, Sambalpur, Rourkela, Berhampur, Angul, Balasore and other Odisha districts on request.',
  },
  {
    id: 'q06',
    category: 'general',
    question: 'How do I book a free site visit?',
    answer:
      'Call or WhatsApp +91 75040 41040, or fill in the form on our Contact page. A designer replies within 24 hours and visits your site at a time that suits you.',
  },
  {
    id: 'q07',
    category: 'general',
    question: 'Can I visit your studio?',
    answer:
      'Yes. Our studio is at 3181/5466, Puri–NH Bypass, Baragada, Bhubaneswar 751018, open Monday to Saturday, 10 AM to 8 PM, and on Sunday by appointment. Free parking is available.',
  },

  // Section 3 · Pricing & Packages (Q08–Q14)
  {
    id: 'q08',
    category: 'pricing',
    question: 'What are your home interior package prices?',
    answer:
      'Full-home packages start at ₹1.8 lakh (studio), ₹3.5 lakh (1BHK), ₹4.5 lakh (2BHK), ₹5.6 lakh (3BHK), ₹6.5 lakh (4BHK penthouse) and ₹8.5 lakh (villa or duplex). Apartment packages include a modular kitchen, wardrobes, TV unit, false ceiling and free design consultancy.',
  },
  {
    id: 'q09',
    category: 'pricing',
    question: 'How much does a 2BHK interior cost in Bhubaneswar?',
    answer:
      'Our 2BHK package starts at ₹4.5 lakh, including a modular kitchen, wardrobes, TV unit and false ceiling. The final cost depends on flat size, finishes and extra rooms, and is fixed in the BOQ after a site visit.',
  },
  {
    id: 'q10',
    category: 'pricing',
    question: 'How much does a 3BHK interior cost in Bhubaneswar?',
    answer:
      'Our 3BHK package starts at ₹5.6 lakh. Larger flats, premium finishes or extra items such as a puja unit, study or bar counter add to the cost, and every item is listed in your BOQ.',
  },
  {
    id: 'q11',
    category: 'pricing',
    question: 'Are there hidden charges or price increases later?',
    answer:
      'No. You get an itemised BOQ with every material, brand and price before work starts. The price changes only if you add or change items, and any change is agreed in writing first.',
  },
  {
    id: 'q12',
    category: 'pricing',
    question: 'Can I customise a package to my budget?',
    answer:
      'Yes. You can choose laminate, acrylic or veneer finishes, drop or add rooms, and pick hardware brands to match your budget. We show the price of each option before you decide.',
  },
  {
    id: 'q13',
    category: 'pricing',
    question: 'How much does a modular kitchen cost?',
    answer:
      'The price depends on the layout, kitchen length and shutter finish. Laminate shutters cost the least; acrylic and PU finishes cost more. Every kitchen uses BWP plywood and soft-close hardware, and your exact price comes in the itemised BOQ after a free site visit.',
  },
  {
    id: 'q14',
    category: 'pricing',
    question: 'Do you offer EMI or stage-wise payment?',
    answer:
      'Payments are made in stages linked to work progress: booking, design approval, material delivery and handover, so you pay as the work moves forward.',
  },

  // Section 4 · Design & Process (Q15–Q20)
  {
    id: 'q15',
    category: 'design',
    question: 'What is your step-by-step process?',
    answer:
      '1) Free site visit and measurement, 2) 2D plan and 3D design, 3) itemised BOQ and schedule, 4) civil, electrical and carpentry work, 5) finishing and installation, 6) quality check, 7) handover and aftercare.',
  },
  {
    id: 'q16',
    category: 'design',
    question: 'Will I see 2D layouts and 3D designs before work starts?',
    answer:
      'Yes. Every project starts with 2D floor plans and furniture layouts, followed by photo-realistic 3D designs of each room, and exterior elevations where needed. Work starts only after you approve the design.',
  },
  {
    id: 'q17',
    category: 'design',
    question: 'Do you follow Vastu?',
    answer:
      'Yes, if you want it. We plan the kitchen, puja room, bedrooms and entrance as per Vastu wherever the layout allows, and explain any trade-off before finalising.',
  },
  {
    id: 'q18',
    category: 'design',
    question: 'Do you design house plans and front elevations?',
    answer:
      'Yes. We prepare Vastu-aligned 2D floor plans, CAD drawings, 3D cut-aways and front elevation designs for new houses, usually in 7–15 days.',
  },
  {
    id: 'q19',
    category: 'design',
    question: 'Can work start before the builder hands over my flat?',
    answer:
      'Yes. We can design from the builder’s floor plan and order materials in advance, so work starts as soon as you get the keys.',
  },
  {
    id: 'q20',
    category: 'design',
    question: 'Do you design puja rooms?',
    answer:
      'Yes. We design puja units and puja rooms in teak, marble or CNC-cut panels, placed in the north-east where possible, with storage for diyas, bells and puja items.',
  },

  // Section 5 · Materials & Warranty (Q21–Q27)
  {
    id: 'q21',
    category: 'execution',
    question: 'How long does a home interior project take?',
    answer:
      'Most apartments are handed over in 45 days after design approval. Studios take about 30 days, penthouses 50 days and villas or duplexes 60 days.',
  },
  {
    id: 'q22',
    category: 'execution',
    question: 'Which plywood is best for Odisha’s humid climate?',
    answer:
      'We use boiling-water-proof (BWP) plywood for kitchens, sink bases and bathroom vanities, and termite-treated plywood for wardrobes and other dry areas. This prevents swelling and termite damage common in Odisha.',
  },
  {
    id: 'q23',
    category: 'execution',
    question: 'Which brands do you use?',
    answer:
      'Plywood from Greenply, CenturyPly and Sylvánply; hardware from Häfele, Hettich and Ebco; electricals from Legrand, Schneider, Anchor and Polycab; lighting from Philips; bath fittings from Jaquar and Cera; paints from Asian Paints; and Saint-Gobain gypsum. Every brand is named in your BOQ.',
  },
  {
    id: 'q24',
    category: 'execution',
    question: 'Gypsum or PVC false ceiling?',
    answer:
      'Gypsum for living rooms and bedrooms, where you want a smooth, seamless finish; PVC for kitchens, bathrooms and balconies, where water and steam are common.',
  },
  {
    id: 'q25',
    category: 'execution',
    question: 'What warranty do you give?',
    answer:
      'A 10-year warranty on modular carcasses, hardware and workmanship, for every package.',
  },
  {
    id: 'q26',
    category: 'execution',
    question: 'What support do I get after handover?',
    answer:
      'We attend to service requests during the warranty period, including hinge and channel adjustments, and give you a care guide for your kitchen and wardrobes.',
  },
  {
    id: 'q27',
    category: 'execution',
    question: 'Do you renovate old homes?',
    answer:
      'Yes. We renovate kitchens, bathrooms, bedrooms and full homes, including damp treatment, rewiring and new ceilings.',
  },

  // Section 6 · Commercial Projects (Q28–Q30)
  {
    id: 'q28',
    category: 'commercial',
    question: 'What commercial projects do you take up?',
    answer:
      'Offices, hotels, restaurants and cafes, hospitals and clinics, salons and spas, schools, retail and jewellery showrooms, and industrial or experience centres.',
  },
  {
    id: 'q29',
    category: 'commercial',
    question: 'How long does a commercial interior take?',
    answer:
      'It depends on size and type: offices usually take 25–50 days, restaurants 30–55 days and hotels 45–90 days. We give you a fixed schedule with the BOQ.',
  },
  {
    id: 'q30',
    category: 'commercial',
    question: 'How do you handle brand identity and business hours?',
    answer:
      'We build your brand colours, logo walls and signage into the design, and can work at night or in phases so your business keeps running.',
  },
];

export default function QaPage() {
  const [selectedCategory, setSelectedCategory] = useState<QaCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openIds, setOpenIds] = useState<string[]>(['q01', 'q08', 'q15']);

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
                HELP CENTRE &bull; FAQ
              </span>
              <span className="w-7 h-[1.5px] bg-[#9C5427]" />
            </div>

            <h1 className="text-3xl sm:text-5xl font-black uppercase text-[#2C1E16] tracking-tight leading-[1.05] mb-4">
              FREQUENTLY ASKED <span className="text-[#9C5427]">QUESTIONS.</span>
            </h1>

            <p className="text-sm sm:text-base text-[#5C534A] leading-relaxed">
              Straight answers about our packages and prices, 2D and 3D design, Vastu, materials, timelines, warranty and commercial projects. Can&apos;t find your question? Call or WhatsApp us.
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
              {filteredItems.map((item) => {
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
                            {item.id.toUpperCase()}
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
                Talk to Our Design Team
              </h2>
              <p className="text-xs sm:text-sm text-white/80">
                Get a free site visit and estimate. We are available Monday to Saturday, 10 AM to 8 PM.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-shrink-0">
              <a
                href="tel:+917504041040"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#9C5427] hover:bg-[#B86733] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-colors whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call +91 75040 41040</span>
              </a>
              <a
                href="https://wa.me/917504041040?text=Hello%20Kalyan%20Design%20Studio%2C%20I%20have%20a%20question%20about%20interior%20design."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap"
              >
                <span>WhatsApp Us</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

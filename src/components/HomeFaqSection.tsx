'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ArrowRight } from 'lucide-react';

const HOME_FAQS = [
  {
    q: 'How much does interior design cost in Bhubaneswar?',
    a: 'At Kalyan Design Studio, full-home packages start at ₹1.8 lakh for a studio, ₹3.5 lakh for a 1BHK, ₹4.5 lakh for a 2BHK and ₹5.6 lakh for a 3BHK. Your final price depends on size and finishes and is fixed in an itemised BOQ after a free site visit.',
  },
  {
    q: 'How long does a full-home interior take?',
    a: 'Most flats are handed over in 45 days from design approval. Studios take about 30 days, penthouses 50 and villas 60, with a penalty clause if we are late.',
  },
  {
    q: 'What does a 2BHK package include?',
    a: 'The ₹4.5 lakh 2BHK package includes a modular kitchen, wardrobes, a TV unit, false ceiling and free design consultancy. Loose furniture, appliances and painting are quoted separately.',
  },
  {
    q: 'Which plywood do you use for kitchens?',
    a: 'We use boiling-water-proof (BWP) plywood for kitchen carcasses and sink bases, because Odisha’s humidity makes ordinary plywood swell over time.',
  },
  {
    q: 'Do I see the design before work starts?',
    a: 'Yes. You get 2D floor plans and photo-realistic 3D designs of every room, and work starts only after you approve them.',
  },
  {
    q: 'Are there hidden charges?',
    a: 'No. The itemised BOQ lists every material, brand and price before work starts, and it changes only if you add or change items.',
  },
  {
    q: 'Which areas do you serve?',
    a: 'We visit sites across Bhubaneswar, Cuttack and Puri, and take projects in other Odisha districts on request.',
  },
  {
    q: 'How do I book a free site visit?',
    a: 'Call or WhatsApp +91 75040 41040, or fill in the form on our Contact page. A designer replies within 24 hours.',
  },
];

export default function HomeFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="home-faq"
      aria-label="Frequently Asked Questions"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#F5EFEB] border-t border-[#1A1815]/8 scroll-mt-24"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="flex items-center justify-center gap-2.5 mb-3">
            <span className="w-6 h-[1.5px] bg-[#9C5427]" />
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] font-semibold text-[#9C5427]">
              QUICK ANSWERS
            </span>
            <span className="w-6 h-[1.5px] bg-[#9C5427]" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black uppercase text-[#1A1815] tracking-tight">
            QUESTIONS HOMEOWNERS <span className="text-[#9C5427]">ASK US.</span>
          </h2>
        </div>

        <div className="space-y-3">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="bg-white rounded-2xl border border-[#1A1815]/10 shadow-xs overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left font-bold text-sm sm:text-base text-[#1A1815] hover:text-[#9C5427] transition-colors cursor-pointer"
                >
                  <span>{item.q}</span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                      isOpen
                        ? 'bg-[#9C5427] text-white rotate-180'
                        : 'bg-[#FAF8F5] text-[#1A1815]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-0">
                    <div className="pt-3 border-t border-[#1A1815]/8 text-xs sm:text-sm text-[#5C534A] leading-relaxed">
                      {item.a}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 sm:mt-10 text-center">
          <Link
            href="/qa"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1A1815] hover:bg-[#9C5427] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md transition-all hover:gap-3"
          >
            <span>See All FAQs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

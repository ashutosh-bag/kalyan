'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { 
  ArrowRight, 
  CheckCircle2, 
  Gem, 
  Layers, 
  Sun, 
  ShieldCheck, 
  Clock, 
  Compass, 
  PhoneCall, 
  Sparkles,
  Award,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Ruler,
  Users,
  MessageSquareText
} from 'lucide-react';

// Smooth counting animation when page is loaded / refreshed
function AnimatedStatCounter({ target, suffix = '+' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let animationFrameId: number;
    let startTimestamp: number | null = null;
    const duration = 2200; // 2.2 seconds smooth exponential count

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease-out exponential deceleration curve
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.floor(ease * target);
      setCount(current);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(animationFrameId);
  }, [target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function AboutPage() {
  const stats = [
    { target: 65250, suffix: '+', label: 'Sq. Ft. Designed & Crafted' },
    { target: 23160, suffix: '+', label: 'Hours of Craftsmanship' },
    { target: 150, suffix: '+', label: 'Turnkey Homes Delivered' },
    { target: 20, suffix: '+', label: 'Years of Combined Mastery' },
  ];

  const processSteps = [
    {
      step: '01',
      title: 'BRIEFING',
      desc: 'We begin with an exhaustive questionnaire to fully grasp the vision, needs and expectations of the Client. Getting the brief right is key to success of the project.',
    },
    {
      step: '02',
      title: 'DESIGN',
      desc: 'Translating the brief into the design blueprint is the next step. We start with a 2-D floor plan followed by 3-D visualisation of the space. This helps paint a vivid picture of the eventual look and feel of the interiors for the client.',
    },
    {
      step: '03',
      title: 'EXECUTION',
      desc: 'This is where the design comes to life. We undertake only end-to-end projects and aim for perfection in every inch. Along with our handpicked team of craftsmen and vendors from across the world, we deliver a globally-inspired functional work of art.',
    },
    {
      step: '04',
      title: 'HANDOVER',
      desc: 'This marks the culmination of an exciting journey for both the client and us as we handover the keys to their new home. A space all set to delight the occupants for years to come.',
    },
  ];

  const pillars = [
    {
      icon: <Gem className="w-5 h-5 text-[#9C5427]" />,
      title: 'Material Honesty & Craft',
      desc: 'Natural Khandagiri sandstone, seasoned Indian teakwood, unlacquered brass, and moisture-resistant marine ply engineered for tropical longevity.',
    },
    {
      icon: <Layers className="w-5 h-5 text-[#9C5427]" />,
      title: 'Tropical Spatial Flow',
      desc: 'Reinterpreting the traditional Odia courtyard (angan) and natural cross-ventilation with razor-sharp modernist geometry and open volumes.',
    },
    {
      icon: <Sun className="w-5 h-5 text-[#9C5427]" />,
      title: 'Circadian Illumination',
      desc: 'Concealed linear architectural lighting calibrated to solar cycles, sculpting serene warmth from morning light until midnight.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#9C5427]" />,
      title: 'Turnkey Rigor in Odisha',
      desc: 'End-to-end execution across Bhubaneswar, Cuttack, and Puri — from structural compliance and custom joinery to guaranteed 45-day handover.',
    },
  ];

  const [activePosterIdx, setActivePosterIdx] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const siteStories = [
    {
      step: '01',
      eyebrow: 'On-Site Vision & Review',
      title: 'Ideas Discussed. Spaces Designed.',
      image: '/images/kalyan/team/site-ideas-discussed.jpg',
      alt: 'Kalyan Design Studio team reviewing architectural plans on-site with a tablet',
      description:
        'Before execution begins, our designers meet right inside the raw space to review 3D plans, refine sightlines, and align every finish with how your family actually lives.',
      highlights: ['Discuss client vision on-site', 'Review technical details', 'Plan seamless execution'],
      icon: <MessageSquareText className="w-4 h-4 text-[#9C5427]" />,
    },
    {
      step: '02',
      eyebrow: 'Interdisciplinary Huddle',
      title: 'Group Discussion. Clear Details. Better Execution.',
      image: '/images/kalyan/team/site-group-discussion.jpg',
      alt: 'Kalyan Design Studio architects and designers collaborating during an on-site group discussion',
      description:
        'Great interiors are built on conversations. Our design, civil, and site execution teams coordinate directly on the floor — noting every corner, lighting point, and practical requirement in real time.',
      highlights: ['Aligned team walkthroughs', 'Zero miscommunication', 'Real-time detail logging'],
      icon: <Users className="w-4 h-4 text-[#9C5427]" />,
    },
    {
      step: '03',
      eyebrow: 'Precision Engineering',
      title: 'Measure Right. Design Better. Build Perfect.',
      image: '/images/kalyan/team/site-measure-right.jpg',
      alt: 'Kalyan Design Studio team taking precise measurements on-site',
      description:
        'Every modular kitchen, floor-to-ceiling wardrobe, and acoustic ceiling starts with verified millimeter-accurate site measurements — eliminating guesswork between CAD drawings and final handover.',
      highlights: ['Verified on-site dimensions', 'Factory-ready accuracy', 'Clean turnkey handover'],
      icon: <Ruler className="w-4 h-4 text-[#9C5427]" />,
    },
  ];

  useEffect(() => {
    if (activePosterIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePosterIdx(null);
      if (e.key === 'ArrowLeft') {
        setActivePosterIdx((prev) =>
          prev === null ? null : (prev - 1 + siteStories.length) % siteStories.length
        );
      }
      if (e.key === 'ArrowRight') {
        setActivePosterIdx((prev) =>
          prev === null ? null : (prev + 1) % siteStories.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [activePosterIdx, siteStories.length]);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2C1E16] flex flex-col font-sans select-none">
      
      {/* 1. Global Navigation */}
      <Navbar />

      <main className="flex-1 w-full pt-28 sm:pt-36 pb-20 sm:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* =============================================================== */}
          {/* 2. ABOUT EDITORIAL HEADER                                        */}
          {/* =============================================================== */}
          <div className="max-w-4xl mb-14 sm:mb-20">
            <div className="flex items-center gap-2.5 mb-3 sm:mb-4">
              <span className="w-8 h-[1.5px] bg-[#9C5427]" />
              <span className="text-xs sm:text-sm uppercase tracking-[0.25em] font-semibold text-[#7D6858]">
                STUDIO ETHOS &amp; HERITAGE
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[58px] font-black uppercase text-[#2C1E16] leading-[1.04] tracking-[-0.03em] mb-6">
              DELIVERING TIMELESS AESTHETICS &amp; ARCHITECTURAL EXCELLENCE ACROSS ODISHA.
            </h1>

            <p className="text-base sm:text-lg text-[#5C534A] leading-relaxed max-w-3xl font-normal">
              With our projects spanning over the spheres of residential, commercial and corporate construction, we, at <strong className="text-[#2C1E16] font-semibold">Kalyan Design Studio</strong>, aim to deliver excellence and timeless aesthetics. Our skillful interdisciplinary team works closely with our clients and engages in a diverse array of design styles from contemporary, modern, and classical to Scandinavian or baroque — truly a one-of-its-kind service.
            </p>
          </div>

          {/* =============================================================== */}
          {/* 3. EDITORIAL SHOWCASE (WE'RE COMMITTED TO TURNING YOUR VISION INTO REALITY) */}
          {/* =============================================================== */}
          <div className="mb-20 sm:mb-28 p-6 sm:p-10 lg:p-12 rounded-[34px] sm:rounded-[44px] bg-[#F5EFEB] border border-[#2C1E16]/8 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-start">
              
              {/* Column 1: Vertical Portrait Interior Visual (Left) */}
              <div className="lg:col-span-4 w-full">
                <div className="relative w-full rounded-2xl sm:rounded-3xl shadow-[0_16px_40px_rgba(44,30,22,0.08)] border border-[#2C1E16]/10 bg-white p-1 sm:p-1.5 transition-shadow duration-300 hover:shadow-2xl">
                  <img
                    src="/images/hero/vision.webp"
                    alt="Kalyan Design Studio - Bedroom Interiors Commission at Assotech, Cuttack"
                    width={1199}
                    height={1312}
                    className="w-full h-auto object-contain rounded-xl sm:rounded-2xl block"
                    fetchPriority="high"
                  />
                </div>
              </div>

              {/* Column 2: Big Bold Heading (Center) */}
              <div className="lg:col-span-4 flex flex-col justify-start pt-1 sm:pt-2">
                <span className="text-xs sm:text-sm uppercase tracking-[0.25em] font-semibold text-[#7D6858] block mb-4 sm:mb-6">
                  ABOUT US
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[44px] xl:text-[52px] font-black uppercase text-[#2C1E16] leading-[1.02] tracking-[-0.03em] font-sans">
                  <span className="block">WE&apos;RE</span>
                  <span className="block">COMMITTED TO</span>
                  <span className="block">TURNING YOUR</span>
                  <span className="block">VISION INTO</span>
                  <span className="block">REALITY</span>
                </h2>
              </div>

              {/* Column 3: Editorial Paragraphs & Elegant Signature (Right) */}
              <div className="lg:col-span-4 flex flex-col justify-between pt-1 sm:pt-3">
                <div className="space-y-4 text-[#5C534A] text-sm sm:text-[15px] leading-relaxed font-normal">
                  <p>
                    Our full service, residential offering covers every detail of your house&apos;s interior designs. From space planning to furnishings, and everything between, we will transform your space into something that is individual to you.
                  </p>
                  <p>
                    At Interiors by Kalyan Design Studio, we aspire to create cohesive and beautiful environments that are as individual as the clients themselves. Our portfolio allows us the opportunity to put our best foot forward. If you are interested in learning more, please get in touch or visit our{' '}
                    <Link
                      href="/contact"
                      className="text-[#2C1E16] font-semibold underline underline-offset-4 decoration-[#9C5427] hover:text-[#9C5427] transition-colors"
                    >
                      Contact
                    </Link>{' '}
                    page.
                  </p>
                  <p>
                    Our home interior design services are comprehensive and include everything - from space planning to custom furniture design, lighting design, material selection, and more. Our team works closely with you to create spaces that resonate a sense of comfort, luxury, and, most importantly, belongingness.
                  </p>
                </div>

                {/* Signature & Studio Mark */}
                <div className="pt-6 mt-6 border-t border-[#2C1E16]/10 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#7D6858] font-medium block">
                      Design Studio
                    </span>
                    <span className="text-sm font-bold text-[#2C1E16]">
                      Kalyan Studio
                    </span>
                  </div>

                  {/* Authentic Founder Signature */}
                  <div className="relative flex items-center">
                    <img
                      src="/images/kalyan/branding/founder-signature.png"
                      alt="Debakalyan Mohanty signature"
                      className="h-16 sm:h-20 md:h-24 w-auto max-w-[180px] sm:max-w-[230px] object-contain opacity-95 select-none pointer-events-none"
                    />
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* =============================================================== */}
          {/* 4. ON-SITE COLLABORATION & PRECISION EDITORIAL SHOWCASE          */}
          {/* =============================================================== */}
          <section id="on-site-process" className="mb-20 sm:mb-28 scroll-mt-28">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 sm:mb-12">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <span className="w-8 h-[1.5px] bg-[#9C5427]" />
                  <span className="text-xs uppercase tracking-[0.24em] font-bold text-[#9C5427]">
                    BEHIND THE SCENES &bull; ON-SITE EXCELLENCE
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-black uppercase text-[#2C1E16] tracking-[-0.02em] leading-[1.06]">
                  FROM CONVERSATIONS &amp; MEASUREMENTS TO DREAM SPACES.
                </h2>
              </div>

              <p className="text-sm sm:text-[15px] text-[#5C534A] leading-relaxed max-w-md">
                Every home and commercial project we deliver begins on the bare floor — with honest listening, coordinated team huddles, and exact millimeter measurements before fabrication ever starts.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 lg:gap-8 items-start">
              {siteStories.map((story, idx) => (
                <article
                  key={story.step}
                  className={`group bg-white rounded-[28px] border border-[#2C1E16]/10 shadow-[0_12px_36px_rgba(44,30,22,0.06)] hover:shadow-[0_24px_56px_rgba(44,30,22,0.14)] transition-all duration-500 overflow-hidden hover:-translate-y-1.5 ${
                    idx === 1 ? 'md:mt-8' : ''
                  }`}
                >
                  {/* Crisp Full 3:4 Portrait Poster Frame (Zero Cropping!) */}
                  <div
                    onClick={() => setActivePosterIdx(idx)}
                    className="relative w-full aspect-[3/4] bg-[#2C1E16] p-2 pb-0 overflow-hidden cursor-pointer"
                  >
                    <div className="relative w-full h-full rounded-t-[20px] overflow-hidden bg-[#1A1815]">
                      <img
                        src={story.image}
                        alt={story.alt}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/55 hover:bg-[#9C5427] text-white backdrop-blur-md flex items-center justify-center shadow-md opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>
                  </div>

                  {/* Editorial Narrative Footer */}
                  <div className="p-6 sm:p-7 space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] font-bold text-[#9C5427]">
                        {story.icon}
                        <span>{story.eyebrow}</span>
                      </span>
                      <span className="text-xs font-mono font-bold text-[#7D6858]">
                        {story.step}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-[#2C1E16] leading-snug group-hover:text-[#9C5427] transition-colors">
                      {story.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#5C534A] leading-relaxed">
                      {story.description}
                    </p>

                    <div className="pt-3 border-t border-[#2C1E16]/8 flex flex-wrap gap-1.5">
                      {story.highlights.map((h) => (
                        <span
                          key={h}
                          className="px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[#2C1E16]/8 text-[10px] font-semibold text-[#2C1E16] tracking-wide"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* =============================================================== */}
          {/* 5. PROVEN 4-STEP METHODOLOGY (EXACT FROM OFFICIAL SITE)          */}
          {/* =============================================================== */}
          <div className="mb-20 sm:mb-28">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="flex items-center justify-center gap-2.5 mb-2">
                <span className="w-6 h-[1.5px] bg-[#9C5427]" />
                <span className="text-xs uppercase tracking-widest font-bold text-[#9C5427]">
                  EXECUTION BLUEPRINT
                </span>
                <span className="w-6 h-[1.5px] bg-[#9C5427]" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-black uppercase text-[#2C1E16] tracking-tight">
                OUR PROVEN 4-STEP PROCESS.
              </h2>
              <p className="text-xs sm:text-sm text-[#7D6858] mt-1">
                How we turn raw spaces into works of art across Bhubaneswar, Cuttack &amp; Puri.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((step) => (
                <div
                  key={step.step}
                  className="p-7 sm:p-8 rounded-[28px] bg-white border border-[#2C1E16]/8 shadow-[0_10px_35px_rgba(44,30,22,0.04)] relative group hover:shadow-xl transition-all hover:-translate-y-1.5 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-4xl font-black text-[#9C5427] block mb-3 font-sans">
                      {step.step}
                    </span>
                    <h3 className="text-lg font-black uppercase tracking-tight text-[#2C1E16] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C534A] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                  <div className="pt-4 mt-6 border-t border-[#2C1E16]/8 text-[11px] font-bold text-[#7D6858] uppercase tracking-wider">
                    Phase {step.step} of 04
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* =============================================================== */}
          {/* 6. ANIMATED METRICS ROW (65250+, 23160+, 150+, 20+)              */}
          {/* =============================================================== */}
          <div className="mb-20 sm:mb-28 p-8 sm:p-12 rounded-[32px] sm:rounded-[40px] bg-[#2C1E16] text-white shadow-xl">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
              {stats.map((stat, idx) => (
                <div key={idx} className={`flex flex-col items-center text-center ${idx > 0 ? 'pt-6 sm:pt-0' : ''}`}>
                  <span className="text-3xl sm:text-5xl lg:text-[54px] font-medium tracking-tight text-white font-sans mb-1.5">
                    <AnimatedStatCounter target={stat.target} suffix={stat.suffix} />
                  </span>
                  <span className="text-xs sm:text-sm text-[#C49B7E] tracking-wider uppercase font-semibold">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* =============================================================== */}
          {/* 7. STUDIO PILLARS OF EXCELLENCE                                  */}
          {/* =============================================================== */}
          <div className="mb-20 sm:mb-28">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs uppercase tracking-widest font-bold text-[#9C5427] block mb-2">
                MATERIAL HONESTY &amp; STANDARDS
              </span>
              <h2 className="text-3xl sm:text-4xl font-black uppercase text-[#2C1E16] tracking-tight">
                OUR ARCHITECTURAL PILLARS.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-7 rounded-[26px] bg-white border border-[#2C1E16]/8 shadow-[0_10px_35px_rgba(44,30,22,0.04)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#FAF7F2] border border-[#2C1E16]/8 flex items-center justify-center mb-5 text-[#9C5427]">
                    {pillar.icon}
                  </div>
                  <h3 className="text-base font-bold uppercase tracking-tight text-[#2C1E16] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C534A] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* =============================================================== */}
          {/* 8. SCHEDULE A CONSULTATION CTA BANNER                            */}
          {/* =============================================================== */}
          <div className="p-8 sm:p-12 lg:p-16 rounded-[34px] sm:rounded-[44px] bg-[#F5EFEB] border border-[#2C1E16]/8 text-[#2C1E16] flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
            <div className="max-w-2xl">
              <span className="text-xs uppercase tracking-widest font-bold text-[#9C5427] block mb-2">
                READY TO BEGIN YOUR JOURNEY?
              </span>
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight leading-tight mb-3">
                LET&apos;S CREATE A HOME THAT FEELS INDIVIDUAL TO YOU.
              </h2>
              <p className="text-sm sm:text-base text-[#5C534A] leading-relaxed">
                Connect directly with Debakalyan Mohanty and our principal architectural team. Schedule a complimentary on-site laser measurement and 3D consultation across Bhubaneswar, Cuttack, or Puri.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 flex-shrink-0 w-full md:w-auto">
              <Link
                href="/services"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white hover:bg-[#FAF7F2] text-[#2C1E16] border border-[#2C1E16]/15 font-bold text-xs uppercase tracking-wider transition-all text-center"
              >
                Explore Services
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#9C5427] hover:bg-[#85451D] text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all text-center flex items-center justify-center gap-2"
              >
                <span>Book Free Site Visit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>
      </main>

      {/* Fullscreen Lightbox for On-Site Team Posters */}
      {mounted &&
        activePosterIdx !== null &&
        createPortal(
          <div
            className="fixed inset-0 z-[999] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
            onClick={() => setActivePosterIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={siteStories[activePosterIdx].title}
          >
            <div
              className="relative w-full max-w-4xl max-h-[94vh] overflow-y-auto bg-white rounded-[24px] sm:rounded-[28px] shadow-2xl border border-[#2C1E16]/10 text-[#2C1E16]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-5 py-3.5 bg-white/95 backdrop-blur-md border-b border-[#2C1E16]/10">
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#9C5427] block">
                    {siteStories[activePosterIdx].eyebrow} &bull; {activePosterIdx + 1} / {siteStories.length}
                  </span>
                  <h3 className="text-sm sm:text-lg font-black uppercase tracking-tight text-[#2C1E16] truncate">
                    {siteStories[activePosterIdx].title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePosterIdx(null)}
                  aria-label="Close poster preview"
                  className="w-9 h-9 rounded-full bg-[#2C1E16] hover:bg-[#9C5427] text-white flex items-center justify-center transition-colors cursor-pointer flex-shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative w-full bg-[#171512] flex items-center justify-center p-3 sm:p-5">
                <img
                  src={siteStories[activePosterIdx].image}
                  alt={siteStories[activePosterIdx].alt}
                  className="max-h-[70vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
                />

                <button
                  type="button"
                  onClick={() =>
                    setActivePosterIdx((prev) =>
                      prev === null ? null : (prev - 1 + siteStories.length) % siteStories.length
                    )
                  }
                  aria-label="Previous poster"
                  className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 hover:bg-[#9C5427] text-[#1A1815] hover:text-white flex items-center justify-center shadow-lg cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActivePosterIdx((prev) =>
                      prev === null ? null : (prev + 1) % siteStories.length
                    )
                  }
                  aria-label="Next poster"
                  className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 hover:bg-[#9C5427] text-[#1A1815] hover:text-white flex items-center justify-center shadow-lg cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 sm:p-6 bg-[#FAF7F2]">
                <p className="text-xs sm:text-sm text-[#5C534A] leading-relaxed">
                  {siteStories[activePosterIdx].description}
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* 9. Global Footer */}
      <Footer />

    </div>
  );
}


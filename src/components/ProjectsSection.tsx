'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/lib/types';
import { PROJECTS } from '@/lib/data';
import { getProjects } from '@/lib/api-client';
import ZoomablePhoto from './ZoomablePhoto';
import { 
  X, 
  ArrowRight, 
  ArrowLeft, 
  ChevronLeft, 
  ChevronRight, 
  MapPin, 
  Calendar, 
  Maximize2, 
  Sparkles, 
  Filter,
  Award,
  MessageSquare,
  Box,
  Eye,
  Building2,
  Layers,
  CheckCircle2
} from 'lucide-react';

// Smooth animated counter triggered on load/refresh (and once visible if scrolled down after refresh)
function AnimatedMetric({
  target,
  suffix = '',
  formatComma = false,
  duration = 1800,
}: {
  target: number;
  suffix?: string;
  formatComma?: boolean;
  duration?: number;
}) {
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setStarted(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let rafId = 0;
    let startTs: number | null = null;
    const step = (ts: number) => {
      if (startTs === null) startTs = ts;
      const progress = Math.min((ts - startTs) / duration, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setValue(Math.round(ease * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [started, target, duration]);

  const formatted = formatComma ? value.toLocaleString('en-US') : String(value);
  return (
    <span ref={spanRef} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

function AnimatedRangeMetric({
  minTarget,
  maxTarget,
  duration = 1800,
}: {
  minTarget: number;
  maxTarget: number;
  duration?: number;
}) {
  const [vals, setVals] = useState({ min: 0, max: 0 });
  const [started, setStarted] = useState(false);
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setStarted(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let rafId = 0;
    let startTs: number | null = null;
    const step = (ts: number) => {
      if (startTs === null) startTs = ts;
      const progress = Math.min((ts - startTs) / duration, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setVals({
        min: Math.round(ease * minTarget),
        max: Math.round(ease * maxTarget),
      });
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setVals({ min: minTarget, max: maxTarget });
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [started, minTarget, maxTarget, duration]);

  return (
    <span ref={spanRef} className="tabular-nums">
      {vals.min}–{vals.max}
    </span>
  );
}

// Ordered landing projects: front-elevation projects first, then interior-only projects by folder name
const LANDING_PROJECT_ORDER = [
  'kyn-proj-hotel-white-sand',
  'kyn-proj-kaushik-residence',
  'kyn-proj-koraput-hotel-3d',
  'kyn-proj-shree-villa',
  'kyn-proj-cuttack-3d-work',
  'kyn-proj-debabrata-sir-site',
  'kyn-proj-dinesh-sir-sundargarh',
  'kyn-proj-sanjay-sir-nageswartangi',
  'kyn-proj-shashikant-sir-patia',
  'kyn-proj-shubhashree-maam-jharpada',
];
const LANDING_PROJECT_INDEX = new Map(LANDING_PROJECT_ORDER.map((id, idx) => [id, idx]));

function selectLandingProjects(list: Project[], category = 'all'): Project[] {
  return list
    .filter((p) => {
      if (!LANDING_PROJECT_INDEX.has(p.id)) return false;
      if (category === 'front-elevation') return Boolean(p.hasFrontElevation);
      if (category === 'hospitality' || category === 'residential') {
        return p.category.toLowerCase() === category;
      }
      return true;
    })
    .sort((a, b) => {
      const aFront = a.hasFrontElevation ? 0 : 1;
      const bFront = b.hasFrontElevation ? 0 : 1;
      if (aFront !== bFront) return aFront - bFront;
      return (LANDING_PROJECT_INDEX.get(a.id) ?? 999) - (LANDING_PROJECT_INDEX.get(b.id) ?? 999);
    });
}

export default function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>(() => selectLandingProjects(PROJECTS, 'all'));
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalTab, setModalTab] = useState<'interior' | '3d'>('interior');
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number>(0);
  const [isPhotoFullscreen, setIsPhotoFullscreen] = useState(false);
  const [cardViewMode, setCardViewMode] = useState<Record<string, '3d' | 'interior'>>({});
  const [loading, setLoading] = useState(false);

  // Smooth Horizontal Carousel State & Refs
  const sliderRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollPrev = () => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const card = container.firstElementChild as HTMLElement;
    const cardWidth = card ? card.offsetWidth + 24 : 400;
    container.scrollBy({ left: -cardWidth, behavior: 'smooth' });
  };

  const scrollNext = () => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const card = container.firstElementChild as HTMLElement;
    const cardWidth = card ? card.offsetWidth + 24 : 400;
    container.scrollBy({ left: cardWidth, behavior: 'smooth' });
  };

  const scrollToIndex = (index: number) => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const targetCard = container.children[index] as HTMLElement;
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  };

  const handleScroll = () => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const scrollLeft = container.scrollLeft;
    const card = container.firstElementChild as HTMLElement;
    const cardWidth = card ? card.offsetWidth + 24 : 400;
    const newIndex = Math.round(scrollLeft / cardWidth);
    setActiveIndex(Math.min(Math.max(newIndex, 0), projects.length - 1));
    setCanScrollLeft(scrollLeft > 15);
    setCanScrollRight(scrollLeft < container.scrollWidth - container.clientWidth - 15);
  };

  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      setActiveIndex(0);
      setCanScrollLeft(false);
      setCanScrollRight(sliderRef.current.scrollWidth > sliderRef.current.clientWidth);
    }
  }, [selectedCategory, projects.length]);

  useEffect(() => {
    async function loadFiltered() {
      setLoading(true);
      try {
        const apiCategory =
          selectedCategory === 'front-elevation' ? 'all' : selectedCategory;
        const data = await getProjects(apiCategory);
        setProjects(selectLandingProjects(data, selectedCategory));
      } catch (err) {
        console.error('Error fetching projects:', err);
        setProjects(selectLandingProjects(PROJECTS, selectedCategory));
      } finally {
        setLoading(false);
      }
    }
    loadFiltered();
  }, [selectedCategory]);

  // Gallery images for active modal tab
  const activeModalImages = useMemo(() => {
    if (!selectedProject) return [];
    if (modalTab === '3d') {
      return selectedProject.gallery3D && selectedProject.gallery3D.length > 0
        ? selectedProject.gallery3D
        : [selectedProject.exterior3D || selectedProject.image];
    }
    return selectedProject.galleryInteriors && selectedProject.galleryInteriors.length > 0
      ? selectedProject.galleryInteriors
      : selectedProject.gallery;
  }, [selectedProject, modalTab]);

  const nextModalImage = () => {
    if (activeModalImages.length <= 1) return;
    setActiveGalleryIndex((prev) => (prev + 1) % activeModalImages.length);
  };

  const prevModalImage = () => {
    if (activeModalImages.length <= 1) return;
    setActiveGalleryIndex((prev) => (prev - 1 + activeModalImages.length) % activeModalImages.length);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isPhotoFullscreen) {
          setIsPhotoFullscreen(false);
        } else {
          setSelectedProject(null);
        }
      } else if (e.key === 'ArrowRight') {
        nextModalImage();
      } else if (e.key === 'ArrowLeft') {
        prevModalImage();
      }
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject, isPhotoFullscreen, activeModalImages.length]);

  const allLandingProjects = useMemo(() => selectLandingProjects(PROJECTS, 'all'), []);

  const categories = useMemo(
    () => [
      { label: 'All Works', value: 'all', count: allLandingProjects.length },
      {
        label: 'Front Elevation',
        value: 'front-elevation',
        count: allLandingProjects.filter((p) => p.hasFrontElevation).length,
      },
      {
        label: 'Hotels & Hospitality',
        value: 'hospitality',
        count: allLandingProjects.filter((p) => p.category === 'hospitality').length,
      },
      {
        label: 'Residential',
        value: 'residential',
        count: allLandingProjects.filter((p) => p.category === 'residential').length,
      },
    ],
    [allLandingProjects]
  );

  return (
    <section id="projects" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] border-t border-[#1A1815]/8 relative select-none scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Editorial Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-[1.5px] bg-[#9C5427]" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.24em] text-[#9C5427]">
              Our Projects Archive
            </span>
          </div>
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#68625A] font-medium">
            Bhubaneswar &bull; Cuttack &bull; Puri &bull; Koraput &bull; Sundargarh
          </span>
        </div>

        {/* Editorial Title & Studio Consultation Callout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 mb-6">
          <div className="lg:col-span-8 space-y-3">
            <h2 className="text-3xl sm:text-5xl lg:text-[56px] font-black uppercase text-[#1A1815] tracking-tight leading-[1.02]">
              OUR PROJECTS
            </h2>
            <p className="text-[#5C564E] text-sm sm:text-base max-w-2xl leading-relaxed">
              Step from exterior architecture into bespoke interior spaces. Commissions with{' '}
              <strong className="text-[#1A1815] font-semibold">front elevation designs</strong> lead our showcase, followed by complete{' '}
              <strong className="text-[#1A1815] font-semibold">3D interior suites</strong> tailored across Odisha.
            </p>
          </div>

          {/* Minimal Editorial Consultation Card */}
          <div className="lg:col-span-4">
            <div className="p-5 sm:p-6 rounded-2xl bg-white/90 backdrop-blur-sm border border-[#1A1815]/10 shadow-[0_8px_30px_rgba(26,24,21,0.04)]">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9C5427]">
                  Private Site Assessment
                </span>
                <Award className="w-4 h-4 text-[#9C5427]" />
              </div>
              <p className="text-xs text-[#68625A] leading-relaxed mb-4">
                Planning a hotel, villa, or residence? Consult directly with our principal architectural designer.
              </p>
              <div className="flex items-center gap-2.5">
                <Link
                  href="/contact"
                  className="flex-1 text-center py-2.5 px-4 bg-[#1A1815] hover:bg-[#9C5427] text-white rounded-full text-[11px] font-bold uppercase tracking-widest transition-colors"
                >
                  Schedule Free Visit
                </Link>
                <a
                  href="https://wa.me/917504041040?text=Hi%20Kalyan%20Design%20Studio%2C%20I%20am%20exploring%20your%20projects%20and%20would%20like%20a%20site%20consultation."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-[#25D366]/10 hover:bg-[#25D366] text-[#25D366] hover:text-white border border-[#25D366]/25 rounded-full transition-colors"
                  title="Chat on WhatsApp"
                >
                  <MessageSquare className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Architectural Ledger Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 border-y border-[#1A1815]/10 divide-y md:divide-y-0 md:divide-x divide-[#1A1815]/10 mb-8 bg-white/50">
          <div className="py-4 px-4 sm:px-6">
            <div className="text-2xl sm:text-3xl font-black text-[#1A1815] tracking-tight">
              <AnimatedMetric target={46000} suffix="+" formatComma />
            </div>
            <div className="text-[11px] uppercase tracking-[0.16em] text-[#68625A] font-semibold mt-1">Sq. Ft. Transformed</div>
          </div>
          <div className="py-4 px-4 sm:px-6">
            <div className="text-2xl sm:text-3xl font-black text-[#9C5427] tracking-tight">
              <AnimatedMetric target={100} suffix="%" />
            </div>
            <div className="text-[11px] uppercase tracking-[0.16em] text-[#68625A] font-semibold mt-1">Turnkey Execution</div>
          </div>
          <div className="py-4 px-4 sm:px-6">
            <div className="text-2xl sm:text-3xl font-black text-[#1A1815] tracking-tight">
              <AnimatedMetric target={10} suffix="-Year" />
            </div>
            <div className="text-[11px] uppercase tracking-[0.16em] text-[#68625A] font-semibold mt-1">Carcass Warranty</div>
          </div>
          <div className="py-4 px-4 sm:px-6">
            <div className="text-2xl sm:text-3xl font-black text-[#9C5427] tracking-tight">
              <AnimatedRangeMetric minTarget={45} maxTarget={90} />
            </div>
            <div className="text-[11px] uppercase tracking-[0.16em] text-[#68625A] font-semibold mt-1">Days Handover SLA</div>
          </div>
        </div>

        {/* Modern Editorial Category Tabs */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 text-xs uppercase tracking-[0.14em] rounded-full whitespace-nowrap transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-[#1A1815] text-white font-bold shadow-sm'
                      : 'bg-white/80 text-[#5C564E] border border-[#1A1815]/10 hover:border-[#9C5427]/50 hover:text-[#9C5427] font-semibold'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                      isSelected ? 'bg-[#9C5427] text-white' : 'bg-[#1A1815]/6 text-[#68625A]'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
          <span className="hidden sm:inline-block text-[11px] uppercase tracking-[0.18em] text-[#7A7369] font-medium">
            Showing {projects.length} {projects.length === 1 ? 'Commission' : 'Commissions'}
          </span>
        </div>

        {/* =================================================================== */}
        {/* SIDE-BY-SIDE SLIDING CAROUSEL WITH 3D EXTERIOR & INSIDE INTERIORS */}
        {/* =================================================================== */}
        <div className="relative group/slider">

          {/* Left Side Arrow Arc Button */}
          <button
            type="button"
            onClick={scrollPrev}
            disabled={!canScrollLeft}
            aria-label="Previous project"
            className="absolute -left-3 sm:-left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-white/95 hover:bg-[#9C5427] text-[#1A1815] hover:text-white shadow-[0_12px_36px_rgba(44,30,22,0.22)] border border-[#1A1815]/10 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-md group disabled:opacity-20 disabled:pointer-events-none disabled:hover:scale-100"
            title="Slide to Previous Project"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 group-hover:-translate-x-0.5 transition-transform" />
          </button>

          {/* Right Side Arrow Arc Button */}
          <button
            type="button"
            onClick={scrollNext}
            disabled={!canScrollRight}
            aria-label="Next project"
            className="absolute -right-3 sm:-right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-white/95 hover:bg-[#9C5427] text-[#1A1815] hover:text-white shadow-[0_12px_36px_rgba(44,30,22,0.22)] border border-[#1A1815]/10 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-md group disabled:opacity-20 disabled:pointer-events-none disabled:hover:scale-100"
            title="Slide to Next Project"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Side-by-Side Sliding Track with Snap Stops */}
          <div
            ref={sliderRef}
            onScroll={handleScroll}
            className="flex items-stretch gap-6 sm:gap-7 overflow-x-auto scroll-smooth snap-x snap-mandatory py-4 px-2 sm:px-3 no-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {projects.map((proj, idx) => {
              const hasFront = Boolean(proj.hasFrontElevation);
              const hasDualGallery = Boolean(proj.gallery3D && proj.gallery3D.length > 0);
              const currentMode = hasDualGallery ? (cardViewMode[proj.id] || '3d') : 'interior';
              const displayImage = currentMode === '3d' 
                ? (proj.exterior3D || proj.image) 
                : (proj.interiorHero || proj.image);
              const insideCount = proj.galleryInteriors ? proj.galleryInteriors.length : proj.gallery.length;
              const indexLabel = String(idx + 1).padStart(2, '0');

              return (
                <div
                  key={proj.id}
                  onClick={() => {
                    setIsPhotoFullscreen(false);
                    setSelectedProject(proj);
                    setModalTab(hasFront && currentMode === '3d' ? '3d' : 'interior');
                    setActiveGalleryIndex(0);
                  }}
                  className="snap-start w-[85vw] sm:w-[380px] md:w-[400px] lg:w-[410px] flex-shrink-0 group cursor-pointer rounded-2xl bg-white border border-[#1A1815]/10 overflow-hidden transition-all duration-500 hover:-translate-y-1.5 shadow-[0_8px_30px_rgba(26,24,21,0.04)] hover:shadow-[0_22px_50px_rgba(26,24,21,0.12)] flex flex-col justify-between"
                >
                  {/* Full-Bleed Architectural Media Frame */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#1A1815]/5 group/img">
                    <img
                      src={displayImage}
                      alt={proj.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                      loading="lazy"
                    />

                    {/* Subtle Architectural Bottom Gradient Scrim */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A1815]/80 via-[#1A1815]/10 to-black/20 opacity-85 group-hover:opacity-95 transition-opacity duration-300 pointer-events-none" />

                    {/* Editorial Index + Mode Tag (Top Left) */}
                    <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-1.5 pointer-events-none">
                      <span className="px-2 py-1 bg-[#1A1815]/85 backdrop-blur-md text-white text-[10px] font-mono font-bold rounded-md tracking-wider">
                        {indexLabel}
                      </span>
                      <span className="px-3 py-1 bg-white/95 backdrop-blur-md border border-[#1A1815]/10 text-[10px] uppercase tracking-[0.14em] font-bold text-[#1A1815] rounded-full shadow-xs flex items-center gap-1.5">
                        {currentMode === '3d' ? (
                          <>
                            <Box className="w-3 h-3 text-[#9C5427]" />
                            <span>{hasFront ? 'Front Elevation' : '3D Interior'}</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3 h-3 text-[#9C5427]" />
                            <span>{hasDualGallery ? 'Inside Work' : '3D Interiors'}</span>
                          </>
                        )}
                      </span>
                    </div>

                    {/* Quick Flip Toggle or Photo Count (Top Right) */}
                    {hasDualGallery ? (
                      <div className="absolute top-3.5 right-3.5 z-20 flex items-center bg-[#1A1815]/75 backdrop-blur-md rounded-full p-0.5 border border-white/20 shadow-md">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setCardViewMode(prev => ({ ...prev, [proj.id]: '3d' }));
                          }}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase transition-all cursor-pointer flex items-center gap-1 ${
                            currentMode === '3d'
                              ? 'bg-[#9C5427] text-white shadow-xs'
                              : 'text-white/80 hover:text-white'
                          }`}
                          title={hasFront ? 'Show Front Elevation' : 'Show 3D Interior'}
                        >
                          <Box className="w-2.5 h-2.5" />
                          <span>{hasFront ? 'Front' : '3D'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setCardViewMode(prev => ({ ...prev, [proj.id]: 'interior' }));
                          }}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase transition-all cursor-pointer flex items-center gap-1 ${
                            currentMode === 'interior'
                              ? 'bg-[#9C5427] text-white shadow-xs'
                              : 'text-white/80 hover:text-white'
                          }`}
                          title="Show Interior Views"
                        >
                          <Eye className="w-2.5 h-2.5" />
                          <span>Inside ({insideCount})</span>
                        </button>
                      </div>
                    ) : (
                      <div className="absolute top-3.5 right-3.5 z-20 px-3 py-1 bg-[#1A1815]/75 backdrop-blur-md rounded-full border border-white/20 shadow-md text-[10px] font-bold tracking-wider uppercase text-white flex items-center gap-1">
                        <Eye className="w-2.5 h-2.5 text-[#E7B88A]" />
                        <span>{insideCount} Photos</span>
                      </div>
                    )}

                    {/* Slide-Up Curiosity "Step Inside" Bar on Hover */}
                    <div className="absolute inset-x-3.5 bottom-3.5 z-10 flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/95 backdrop-blur-md border border-white/40 shadow-lg translate-y-2 opacity-90 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1A1815]">
                        {hasFront && currentMode === '3d'
                          ? `Step Inside • ${insideCount} Spaces`
                          : `Explore All ${insideCount} Views`}
                      </span>
                      <span className="w-6 h-6 rounded-full bg-[#9C5427] text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Editorial Card Body */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-[11px] uppercase tracking-[0.14em] text-[#7A7369] font-semibold mb-2">
                        <span className="inline-flex items-center gap-1 text-[#9C5427]">
                          <MapPin className="w-3 h-3" />
                          <span>{proj.location}</span>
                        </span>
                        <span aria-hidden="true">&bull;</span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{proj.year}</span>
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#1A1815] group-hover:text-[#9C5427] transition-colors leading-snug">
                        {proj.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#5C564E] mt-2 line-clamp-2 leading-relaxed">
                        {proj.description}
                      </p>
                    </div>

                    {/* Hairline Footer & Direct Action */}
                    <div className="pt-4 mt-5 border-t border-[#1A1815]/10 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#7A7369] truncate">
                        <Building2 className="w-3.5 h-3.5 text-[#9C5427] flex-shrink-0" />
                        <span className="truncate">{proj.structureType || proj.category}</span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(proj);
                          setModalTab('interior');
                          setActiveGalleryIndex(0);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9C5427] hover:text-[#1A1815] transition-colors cursor-pointer flex-shrink-0 group/btn"
                      >
                        <span>See Inside</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination Indicators */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {projects.map((proj, idx) => (
              <button
                key={proj.id}
                onClick={() => scrollToIndex(idx)}
                aria-label={`Go to ${proj.title}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  activeIndex === idx 
                    ? 'w-8 bg-[#9C5427]' 
                    : 'w-2 bg-[#1A1815]/20 hover:bg-[#1A1815]/40'
                }`}
              />
            ))}
          </div>

        </div>

        {/* Explore All Works in Dedicated Gallery Link */}
        <div className="mt-12 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-[#1A1815] hover:bg-[#9C5427] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md transition-all hover:gap-4 cursor-pointer"
          >
            <span>Explore Complete Projects Gallery (36+ Works)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* =================================================================== */}
        {/* MODAL: 3D STRUCTURE & EXECUTED INTERIOR WORK SHOWCASE               */}
        {/* =================================================================== */}
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-10 bg-black/85 backdrop-blur-md animate-in fade-in duration-300"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="relative w-full max-w-5xl max-h-[94vh] flex flex-col bg-[#FAF7F2] border border-[#1A1815]/15 rounded-3xl shadow-2xl overflow-hidden text-[#1A1815]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Sticky Top Header Bar */}
              <div className="sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#1A1815]/10 shadow-xs gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#1A1815]/15 text-[#1A1815] hover:text-[#9C5427] hover:border-[#9C5427]/50 transition-colors text-xs sm:text-sm font-medium shadow-xs cursor-pointer active:scale-95 flex-shrink-0"
                  aria-label="Back to projects"
                >
                  <ArrowLeft className="w-4 h-4 text-[#9C5427]" />
                  <span>Back</span>
                </button>

                {/* 3D vs Interior Tab Switcher in Modal */}
                {selectedProject.gallery3D && selectedProject.gallery3D.length > 0 ? (
                  <div className="flex items-center bg-white border border-[#1A1815]/12 rounded-full p-1 shadow-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setModalTab('3d');
                        setActiveGalleryIndex(0);
                      }}
                      className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                        modalTab === '3d'
                          ? 'bg-[#9C5427] text-white shadow-xs'
                          : 'text-[#68625A] hover:text-[#1A1815]'
                      }`}
                    >
                      <Box className="w-3.5 h-3.5" />
                      <span>
                        {selectedProject.hasFrontElevation ? 'Front Elevation' : 'Bedroom 3D'} ({selectedProject.gallery3D.length})
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setModalTab('interior');
                        setActiveGalleryIndex(0);
                      }}
                      className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                        modalTab === 'interior'
                          ? 'bg-[#9C5427] text-white shadow-xs'
                          : 'text-[#68625A] hover:text-[#1A1815]'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Inside Work ({selectedProject.galleryInteriors ? selectedProject.galleryInteriors.length : selectedProject.gallery.length})</span>
                    </button>
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#9C5427] text-white text-xs font-bold uppercase tracking-wider shadow-xs">
                    <Eye className="w-3.5 h-3.5" />
                    <span>3D Interiors ({selectedProject.galleryInteriors ? selectedProject.galleryInteriors.length : selectedProject.gallery.length})</span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="w-9 h-9 rounded-full bg-white border border-[#1A1815]/15 text-[#1A1815] hover:text-white hover:bg-[#9C5427] flex items-center justify-center transition-colors focus:outline-none shadow-xs cursor-pointer flex-shrink-0"
                  aria-label="Close project modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Modal Content */}
              <div className="overflow-y-auto p-4 sm:p-8 lg:p-10 flex-1">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Photo Viewer (Col 1-7) */}
                  <div className="lg:col-span-7 flex flex-col space-y-4">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#1A1815]/15 bg-[#1A1815] shadow-md group">
                      <ZoomablePhoto
                        src={activeModalImages[activeGalleryIndex] || selectedProject.image}
                        alt={`${selectedProject.title} ${modalTab === '3d' ? '3D Render' : 'Interior'}`}
                        className="w-full h-full"
                        imgClassName="w-full h-full object-contain"
                        onExpand={() => setIsPhotoFullscreen(true)}
                      />

                      {/* Photo Counter Pill */}
                      <div className="pointer-events-none absolute top-3 left-3 z-20 bg-black/70 backdrop-blur-md text-white text-[11px] font-mono px-3 py-1 rounded-full border border-white/20">
                        {modalTab === '3d' ? (selectedProject.hasFrontElevation ? 'FRONT ELEVATION' : '3D ARCHITECTURE') : 'INTERIOR'} • {activeGalleryIndex + 1} / {activeModalImages.length}
                      </div>

                      {/* Navigation Arrows */}
                      {activeModalImages.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={prevModalImage}
                            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-[#9C5427] text-white flex items-center justify-center transition-all cursor-pointer backdrop-blur-sm"
                            title="Previous Image (Left Arrow)"
                          >
                            <ChevronLeft className="w-5 h-5" />
                          </button>
                          <button
                            type="button"
                            onClick={nextModalImage}
                            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-[#9C5427] text-white flex items-center justify-center transition-all cursor-pointer backdrop-blur-sm"
                            title="Next Image (Right Arrow)"
                          >
                            <ChevronRight className="w-5 h-5" />
                          </button>
                        </>
                      )}
                    </div>

                    {/* Thumbnail Strip */}
                    {activeModalImages.length > 1 && (
                      <div className="flex space-x-2.5 overflow-x-auto pb-2 no-scrollbar">
                        {activeModalImages.map((img, i) => (
                          <button
                            key={i}
                            onClick={() => setActiveGalleryIndex(i)}
                            className={`relative w-20 h-14 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all cursor-pointer ${
                              activeGalleryIndex === i 
                                ? 'border-[#9C5427] scale-102 shadow-md ring-2 ring-[#9C5427]/30' 
                                : 'border-transparent opacity-60 hover:opacity-100'
                            }`}
                          >
                            <img src={img} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="text-[11px] text-[#7A7369] flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#9C5427]" />
                      <span>Click, scroll, or use +/- controls to zoom in &amp; inspect details</span>
                    </div>
                  </div>

                  {/* Project Specs (Col 8-12) */}
                  <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[11px] uppercase tracking-[0.25em] text-[#9C5427] font-bold">
                          {selectedProject.category}
                        </span>
                        <span>&bull;</span>
                        <span className="text-xs text-[#7A7369] font-semibold">
                          {selectedProject.structureType || 'Architectural Structure'}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bounce text-[#1A1815]">
                        {selectedProject.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#9C5427] font-semibold mt-1">
                        {selectedProject.location} {selectedProject.year ? `• ${selectedProject.year}` : ''} {selectedProject.areaSqFt ? `• ${selectedProject.areaSqFt.toLocaleString()} sq ft` : ''}
                      </p>
                    </div>

                    <div className="space-y-4 text-[#5C564E] text-xs sm:text-sm leading-relaxed border-t border-b border-[#1A1815]/10 py-4">
                      <p>{selectedProject.description}</p>
                      {selectedProject.client && (
                        <div>
                          <span className="text-[11px] uppercase tracking-wider text-[#7A7369] font-semibold block mb-1">
                            Commissioning Client:
                          </span>
                          <span className="text-[#1A1815] font-medium">{selectedProject.client}</span>
                        </div>
                      )}
                    </div>

                    {/* Materials palette */}
                    {(selectedProject.materials || []).length > 0 && (
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-[#7A7369] font-semibold block mb-2">
                          Key Material Specifications:
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {(selectedProject.materials || []).map((mat, i) => (
                            <span key={i} className="text-xs bg-white border border-[#1A1815]/10 text-[#4A453F] px-3 py-1 rounded-lg">
                              {mat}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="pt-2 flex flex-col sm:flex-row gap-3">
                      <Link
                        href="/contact"
                        onClick={() => setSelectedProject(null)}
                        className="flex-1 inline-flex items-center justify-center py-3.5 bg-[#9C5427] hover:bg-[#85451D] text-white font-semibold text-sm rounded-full transition-all shadow-md hover:scale-[1.01] cursor-pointer text-center"
                      >
                        Schedule Free Assessment
                      </Link>
                      <a
                        href={`https://wa.me/917504041040?text=Hi%20Kalyan%20Design%20Studio%2C%20I%20am%20inquiring%20about%20your%20project%20${encodeURIComponent(selectedProject.title)}.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center py-3.5 px-5 bg-[#25D366]/10 hover:bg-[#25D366] text-[#25D366] hover:text-white border border-[#25D366]/30 font-semibold text-sm rounded-full transition-all text-center"
                      >
                        Chat on WhatsApp
                      </a>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        )}

        {/* Fullscreen Zoom Lightbox for Active Project Photo */}
        {selectedProject && isPhotoFullscreen && (
          <div
            className="fixed inset-0 z-[70] bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-6 text-white animate-in fade-in duration-200"
            onClick={() => setIsPhotoFullscreen(false)}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h4 className="text-sm sm:text-lg font-bold">{selectedProject.title}</h4>
                <p className="text-xs text-white/60">
                  Photo {activeGalleryIndex + 1} of {activeModalImages.length} &bull; Click or scroll to zoom
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsPhotoFullscreen(false)}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer"
                aria-label="Exit fullscreen view"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className="relative flex-1 my-4 flex items-center justify-center overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {activeModalImages.length > 1 && (
                <button
                  type="button"
                  onClick={prevModalImage}
                  className="absolute left-2 sm:left-6 z-30 p-3 rounded-full bg-black/70 hover:bg-[#9C5427] text-white border border-white/15 cursor-pointer"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}

              <ZoomablePhoto
                src={activeModalImages[activeGalleryIndex] || selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full max-w-6xl max-h-[82vh] rounded-2xl"
                imgClassName="w-full h-full object-contain"
                onExpand={() => setIsPhotoFullscreen(false)}
                isExpanded
              />

              {activeModalImages.length > 1 && (
                <button
                  type="button"
                  onClick={nextModalImage}
                  className="absolute right-2 sm:right-6 z-30 p-3 rounded-full bg-black/70 hover:bg-[#9C5427] text-white border border-white/15 cursor-pointer"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

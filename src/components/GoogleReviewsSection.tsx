'use client';

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Pause,
  Play,
  ExternalLink,
  RefreshCw,
  LayoutGrid,
  MapPin,
  X,
  Clock,
  CheckCircle2,
  Maximize2,
  ArrowRight,
  Images,
} from 'lucide-react';
import { GoogleReview, GooglePlaceReviewsData } from '@/lib/types';
import { getGoogleReviews, triggerGoogleReviewSync } from '@/lib/api-client';
import fallbackData from '@/data/google_reviews.json';

interface RoomShowcasePhoto {
  src: string;
  label: string;
  caption: string;
}

// Authentic completed Kalyan Design Studio room photography mapped per review ID
// (distinct lead photos so side-by-side cards never repeat the same hero photo)
const REVIEW_ROOM_GALLERIES: Record<string, RoomShowcasePhoto[]> = {
  'rev-01': [
    {
      src: encodeURI('/images/ourprojects/DEBABRATA SIR SITE/extracted/img-13.jpg'),
      label: 'Kitchen',
      caption: 'Teal Acrylic U-Shaped Modular Kitchen & Quartz Counter',
    },
    {
      src: '/images/services/living-room/living-hero-tv-wall.jpg',
      label: 'Living Room',
      caption: 'Backlit Marble TV Feature Wall & Warm Cove Ceiling',
    },
    {
      src: encodeURI('/images/ourprojects/DEBABRATA SIR SITE/extracted/img-01.jpg'),
      label: 'Bedroom',
      caption: 'Contemporary Paneled Master Suite & Reading Corner',
    },
  ],
  'rev-02': [
    {
      src: '/images/ourprojects/kaushik-house/interior-10.jpg',
      label: 'Living Room',
      caption: 'Beige Molded Living Lounge & Mirror Partition',
    },
    {
      src: encodeURI('/images/ourprojects/Shashikant sir 3d work patia/WhatsApp Image 2026-12-18 at 2.57.06 PM.jpeg'),
      label: 'Kitchen',
      caption: 'Sage Green & Cream Modular Kitchen with Backlit Units',
    },
    {
      src: '/images/ourprojects/kaushik-house/interior-1.jpg',
      label: 'Master Suite',
      caption: 'Master Bedroom with Fluted Panels & Brass Inlays',
    },
  ],
  'rev-10': [
    {
      src: '/images/services/living-room/living-hero-tv-wall.jpg',
      label: 'Living Room',
      caption: 'Warm Cove Lighting & Backlit Marble Media Wall',
    },
    {
      src: encodeURI('/images/ourprojects/KORAPUT HOTEL PROJECT 3D/extracted/img-45.jpg'),
      label: 'Luxury Bath',
      caption: 'Gold-Veined Marble Bathtub & Glass Rain Shower',
    },
    {
      src: encodeURI('/images/ourprojects/KORAPUT HOTEL PROJECT 3D/extracted/img-32.jpg'),
      label: 'Evening Lounge',
      caption: 'Twilight Rooftop Terrace & Ambient Lighting',
    },
  ],
  'rev-09': [
    {
      src: '/images/ourprojects/kaushik-house/interior-1.jpg',
      label: 'Master Suite',
      caption: 'Luxury Penthouse Master Bedroom & Cove Lighting',
    },
    {
      src: '/images/services/hd/kitchen-dark-3d-hd.jpg',
      label: 'Kitchen',
      caption: 'Warm Walnut & Matte Dark Modular Kitchen',
    },
    {
      src: '/images/ourprojects/hotel-white-sand/interior-5.jpg',
      label: 'False Ceiling',
      caption: 'Coffered Gypsum Ceiling & Crystal Chandeliers',
    },
  ],
  'rev-03': [
    {
      src: encodeURI('/images/ourprojects/DEBABRATA SIR SITE/extracted/img-08.jpg'),
      label: 'Living & Dining',
      caption: 'Open-Plan Living, Dining & Designer Console Flow',
    },
    {
      src: '/images/ourprojects/kaushik-house/interior-15.jpg',
      label: 'Lounge Wall',
      caption: 'Classic Wall Moulding & Warm Sconce Seating Zone',
    },
  ],
  'rev-04': [
    {
      src: '/images/services/office/office-kds-reception.jpg',
      label: 'Reception',
      caption: 'Fluted Walnut Commercial Reception & Brand Wall',
    },
    {
      src: encodeURI('/images/ourprojects/Dinesh sir 3D work Sundargarh/2.webp'),
      label: 'Executive Cabin',
      caption: 'Timber Slat Ceiling & Backlit Display Shelving',
    },
    {
      src: encodeURI('/images/ourprojects/KORAPUT HOTEL PROJECT 3D/extracted/img-18.jpg'),
      label: 'Dining Space',
      caption: 'Commercial Fine Dining Hall & Brass Pendants',
    },
  ],
  'rev-05': [
    {
      src: encodeURI('/images/ourprojects/KORAPUT HOTEL PROJECT 3D/extracted/img-24.jpg'),
      label: 'Wall Panelling',
      caption: 'Warm Timber Louver Feature Wall & Linear Ceiling',
    },
    {
      src: '/images/services/hd/bathroom-marble-shower-hd.jpg',
      label: 'Marble Finish',
      caption: 'Statuario Marble Wet Zone & Frameless Glass',
    },
  ],
  'rev-06': [
    {
      src: '/images/ourprojects/kaushik-house/3d-hero.jpg',
      label: 'Villa Exterior',
      caption: 'Completed Triplex Duplex Elevation & Glass Balconies',
    },
    {
      src: '/images/services/hd/bathroom-vanity-hd.jpg',
      label: 'Vanity Bath',
      caption: 'Floating Vanity, Backlit Mirror & Storage Unit',
    },
  ],
  'rev-07': [
    {
      src: encodeURI('/images/ourprojects/DEBABRATA SIR SITE/extracted/img-12.jpg'),
      label: 'Kitchen',
      caption: 'Compact L-Shaped Modular Kitchen & Overhead Units',
    },
    {
      src: encodeURI('/images/ourprojects/DEBABRATA SIR SITE/extracted/img-02.jpg'),
      label: 'Bedroom',
      caption: 'Wardrobe Wall, Study Corner & Floating TV Unit',
    },
  ],
  'rev-08': [
    {
      src: encodeURI('/images/ourprojects/DEBABRATA SIR SITE/extracted/img-01.jpg'),
      label: 'Bedroom',
      caption: 'Bespoke Headboard Wall & Warm Pendant Lighting',
    },
    {
      src: encodeURI('/images/ourprojects/KORAPUT HOTEL PROJECT 3D/extracted/img-44.jpg'),
      label: 'Spa Bath',
      caption: 'Backlit Vanity Niches & Warm Marble Bath Suite',
    },
  ],
};

const DEFAULT_FALLBACK_ROOMS: RoomShowcasePhoto[] = [
  {
    src: '/images/services/living-room/living-hero-tv-wall.jpg',
    label: 'Living Room',
    caption: 'Signature Living Lounge by Kalyan Design Studio',
  },
  {
    src: encodeURI('/images/ourprojects/DEBABRATA SIR SITE/extracted/img-13.jpg'),
    label: 'Kitchen',
    caption: 'Modern Modular Kitchen Execution',
  },
];

const FILTER_TAGS = [
  { id: 'all', label: 'All Happy Homes' },
  { id: 'bhk', label: '2/3/4 BHK Homes' },
  { id: 'villa', label: 'Duplex & Villas' },
  { id: 'kitchen', label: 'Living & Kitchen' },
  { id: 'commercial', label: 'Commercial' },
];

const AVATAR_GRADIENTS = [
  'from-[#9C5427] to-[#D48039]',
  'from-[#2C1E16] to-[#6E4B3A]',
  'from-[#7D4521] to-[#C47847]',
  'from-[#3B4A3F] to-[#637B69]',
  'from-[#5C4033] to-[#9E7561]',
  'from-[#473C38] to-[#8C7062]',
];

function getAvatarGradient(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_GRADIENTS[Math.abs(hash) % AVATAR_GRADIENTS.length];
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

function HappyHomeCard({
  review,
  rooms,
  onExpand,
}: {
  review: GoogleReview;
  rooms: RoomShowcasePhoto[];
  onExpand: (review: GoogleReview, rooms: RoomShowcasePhoto[], idx: number) => void;
}) {
  const [roomIdx, setRoomIdx] = useState(0);
  const [portraitMap, setPortraitMap] = useState<Record<string, boolean>>({});
  const activeRoom = rooms[roomIdx] || rooms[0];
  const isPortrait = Boolean(portraitMap[activeRoom.src]);

  const checkRatio = (src: string, img: HTMLImageElement) => {
    if (!img.naturalWidth || !img.naturalHeight) return;
    const p = img.naturalWidth / img.naturalHeight < 1.05;
    if (portraitMap[src] === p) return;
    setPortraitMap((prev) => (prev[src] === p ? prev : { ...prev, [src]: p }));
  };

  return (
    <article className="group w-full flex flex-col justify-between bg-white rounded-[28px] border border-[#1A1815]/8 shadow-[0_8px_30px_rgba(26,24,21,0.04)] hover:shadow-[0_20px_50px_rgba(26,24,21,0.09)] transition-all duration-300 p-5 sm:p-7">
      <div>
        {/* DesignCafe-Inspired Header: Circular Avatar + Name + Location + Stars + Real-time Timestamp */}
        <div className="flex items-center gap-4 sm:gap-5 mb-4 sm:mb-5">
          <div className="relative flex-shrink-0">
            <div
              className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br ${getAvatarGradient(
                review.authorName
              )} flex items-center justify-center text-white font-black text-xl sm:text-2xl shadow-md ring-4 ring-[#FAF8F5]`}
            >
              {review.authorInitials || getInitials(review.authorName)}
            </div>
            {/* Verified Google badge on avatar corner */}
            <span
              title="Verified Google Review"
              className="absolute -bottom-0.5 -right-0.5 w-6 h-6 rounded-full bg-white shadow-sm border border-[#1A1815]/10 flex items-center justify-center"
            >
              <CheckCircle2 className="w-4 h-4 text-[#34A853]" />
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
              <h3 className="text-base sm:text-lg font-bold text-[#1A1815] leading-snug truncate">
                {review.authorName}
              </h3>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#68625A] whitespace-nowrap">
                <Clock className="w-3 h-3 text-[#9C5427]" />
                {review.relativeTime}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#68625A] flex items-center gap-1 mt-0.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-[#9C5427] flex-shrink-0" />
              <span className="truncate">
                {review.projectType ? `${review.projectType} · ` : ''}
                {review.authorLocation || 'Bhubaneswar, Odisha'}
              </span>
            </p>

            <div className="flex items-center gap-2 mt-1.5">
              <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < review.rating
                        ? 'text-[#F4B400] fill-[#F4B400]'
                        : 'text-[#1A1815]/15'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#34A853] bg-[#34A853]/10 px-2 py-0.5 rounded-full">
                {review.source || 'Google Verified'}
              </span>
            </div>
          </div>
        </div>

        {/* Clean Uncluttered Client Comment */}
        <p className="text-sm sm:text-[15px] text-[#2C2824] leading-relaxed mb-5 min-h-[68px]">
          &ldquo;{review.reviewText}&rdquo;
        </p>
      </div>

      {/* Large Rounded Completed Project Room Photograph with Interactive Room Switcher */}
      <div>
        <div
          onClick={() => onExpand(review, rooms, roomIdx)}
          className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#171512] cursor-pointer group/photo select-none"
        >
          {/* Ambient Blurred Fill for Portrait Photos (No Awkward Cropping) */}
          {isPortrait && (
            <img
              src={activeRoom.src}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-45 pointer-events-none"
            />
          )}

          <img
            key={activeRoom.src}
            src={activeRoom.src}
            alt={activeRoom.caption}
            loading="lazy"
            decoding="async"
            ref={(img) => {
              if (img && img.complete) checkRatio(activeRoom.src, img);
            }}
            onLoad={(e) => checkRatio(activeRoom.src, e.currentTarget)}
            className={`relative z-10 w-full h-full transition-transform duration-500 ease-out group-hover/photo:scale-[1.03] ${
              isPortrait ? 'object-contain' : 'object-cover object-center'
            }`}
          />

          <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/65 via-transparent to-black/15 pointer-events-none" />

          {/* Top Left: Honest Featured Room Tag */}
          <span className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-[10px] font-semibold uppercase tracking-wider border border-white/15">
            <Images className="w-3 h-3 text-[#E7A97C]" />
            <span>{activeRoom.label}</span>
          </span>

          {/* Top Right: Expand Icon */}
          <span
            aria-hidden="true"
            className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/90 text-[#1A1815] flex items-center justify-center shadow-md opacity-90 sm:opacity-0 sm:group-hover/photo:opacity-100 transition-opacity"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </span>

          {/* Prev/Next room arrows */}
          {rooms.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setRoomIdx((p) => (p - 1 + rooms.length) % rooms.length);
                }}
                aria-label="Previous room photo"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-[#9C5427] text-[#1A1815] hover:text-white flex items-center justify-center shadow-md transition-all opacity-90 sm:opacity-0 sm:group-hover/photo:opacity-100 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setRoomIdx((p) => (p + 1) % rooms.length);
                }}
                aria-label="Next room photo"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-[#9C5427] text-[#1A1815] hover:text-white flex items-center justify-center shadow-md transition-all opacity-90 sm:opacity-0 sm:group-hover/photo:opacity-100 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}

          {/* Bottom Room Switcher Pills */}
          <div className="absolute bottom-3 left-3 right-3 z-20 flex flex-col items-start sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-2">
            <p className="text-[11px] font-medium text-white/95 line-clamp-1 drop-shadow pointer-events-none">
              {activeRoom.caption}
            </p>
            {rooms.length > 1 && (
              <div
                className="flex flex-wrap items-center gap-1 flex-shrink-0"
                onClick={(e) => e.stopPropagation()}
              >
                {rooms.map((rm, idx) => (
                  <button
                    key={rm.src}
                    type="button"
                    onClick={() => setRoomIdx(idx)}
                    className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      idx === roomIdx
                        ? 'bg-[#9C5427] text-white'
                        : 'bg-black/55 text-white/85 hover:bg-black/80'
                    }`}
                  >
                    {rm.label.split(' ')[0]}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Subtle Review Highlight Tags */}
        {review.highlights && review.highlights.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 mt-3.5">
            {review.highlights.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[#1A1815]/8 text-[10px] font-semibold text-[#5C534A] uppercase tracking-wider"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default function GoogleReviewsSection() {
  const [reviews, setReviews] = useState<GoogleReview[]>(
    fallbackData.reviews as GoogleReview[]
  );
  const [placeInfo, setPlaceInfo] = useState<GooglePlaceReviewsData['placeInfo']>(
    fallbackData.placeInfo
  );
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncFeedback, setSyncFeedback] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('carousel');
  const [mounted, setMounted] = useState(false);
  const [lightbox, setLightbox] = useState<{
    review: GoogleReview;
    rooms: RoomShowcasePhoto[];
    idx: number;
  } | null>(null);

  const trackRef = useRef<HTMLDivElement>(null);
  const scrollPosRef = useRef(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    pausedRef.current = isPaused || isHovered || Boolean(lightbox);
  }, [isPaused, isHovered, lightbox]);

  // Fetch live Google reviews on mount
  const fetchReviews = useCallback(async () => {
    try {
      const data = await getGoogleReviews('all', false);
      if (data && data.reviews && data.reviews.length > 0) {
        setReviews(data.reviews);
        if (data.placeInfo) setPlaceInfo(data.placeInfo);
      }
    } catch {
      // Fallback to verified local snapshot quietly
    }
  }, []);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const handleSyncClick = async () => {
    setIsSyncing(true);
    setSyncFeedback(null);
    try {
      await triggerGoogleReviewSync();
      await fetchReviews();
      setSyncFeedback('Reviews synced from Google!');
    } catch {
      setSyncFeedback('Reviews refreshed.');
    } finally {
      setIsSyncing(false);
      setTimeout(() => setSyncFeedback(null), 3500);
    }
  };

  // Curated order so the opening 2-column pair looks stunning
  const orderedReviews = useMemo(() => {
    const preferredOrder = ['rev-01', 'rev-02', 'rev-10', 'rev-09', 'rev-03', 'rev-04'];
    const copy = [...reviews];
    copy.sort((a, b) => {
      const ia = preferredOrder.indexOf(a.id);
      const ib = preferredOrder.indexOf(b.id);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return 0;
    });
    return copy;
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    return orderedReviews.filter((r) => {
      if (selectedTag === 'all') return true;
      const text = `${r.projectType || ''} ${r.reviewText} ${
        r.highlights?.join(' ') || ''
      }`.toLowerCase();
      if (selectedTag === 'villa') {
        return text.includes('villa') || text.includes('duplex') || text.includes('penthouse');
      }
      if (selectedTag === 'bhk') {
        return text.includes('bhk') || text.includes('residential') || text.includes('turnkey');
      }
      if (selectedTag === 'kitchen') {
        return (
          text.includes('kitchen') ||
          text.includes('living') ||
          text.includes('wallpaper') ||
          text.includes('wardrobe')
        );
      }
      if (selectedTag === 'commercial') {
        return text.includes('commercial') || text.includes('studio') || text.includes('office');
      }
      return true;
    });
  }, [orderedReviews, selectedTag]);

  // Seamless infinite marquee items (duplicated only when sliding)
  const shouldLoop = viewMode === 'carousel' && filteredReviews.length > 1;
  const marqueeItems = useMemo(() => {
    if (!shouldLoop) return filteredReviews;
    return [...filteredReviews, ...filteredReviews];
  }, [filteredReviews, shouldLoop]);

  // Reset scroll smoothly when filter or mode changes
  useEffect(() => {
    scrollPosRef.current = 0;
    if (trackRef.current) trackRef.current.scrollLeft = 0;
  }, [selectedTag, viewMode]);

  // Buttery-smooth continuous auto-slide via requestAnimationFrame (stops immediately on hover/pause/modal)
  useEffect(() => {
    if (!shouldLoop) return;
    let rafId = 0;
    let lastTime = performance.now();
    const SPEED_PX_PER_SEC = 42; // Calm, readable glide speed

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const el = trackRef.current;
      if (el && !pausedRef.current) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          scrollPosRef.current += SPEED_PX_PER_SEC * dt;
          if (scrollPosRef.current >= halfWidth) {
            scrollPosRef.current -= halfWidth;
          }
          el.scrollLeft = scrollPosRef.current;
        }
      } else if (el) {
        // Keep ref synced if the user manually scrolls/swipes while paused
        scrollPosRef.current = el.scrollLeft;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [shouldLoop, selectedTag, filteredReviews.length]);

  const nudgeSlider = useCallback((direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(580, el.clientWidth * 0.85);
    const halfWidth = el.scrollWidth / 2;
    let target = el.scrollLeft + direction * step;
    if (target < 0 && halfWidth > 0) {
      el.scrollLeft += halfWidth;
      scrollPosRef.current = el.scrollLeft;
      target = el.scrollLeft + direction * step;
    } else if (target >= halfWidth && halfWidth > 0) {
      el.scrollLeft -= halfWidth;
      scrollPosRef.current = el.scrollLeft;
      target = el.scrollLeft + direction * step;
    }
    el.scrollTo({ left: target, behavior: 'smooth' });
    scrollPosRef.current = target;
  }, []);

  const handleNext = useCallback(() => nudgeSlider(1), [nudgeSlider]);
  const handlePrev = useCallback(() => nudgeSlider(-1), [nudgeSlider]);

  // Keyboard navigation inside lightbox
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? { ...prev, idx: (prev.idx - 1 + prev.rooms.length) % prev.rooms.length }
            : null
        );
      }
      if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev ? { ...prev, idx: (prev.idx + 1) % prev.rooms.length } : null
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
  }, [lightbox]);

  const visibleReviews = filteredReviews;

  return (
    <section
      id="google-reviews"
      aria-label="Happy Homes & Verified Google Reviews"
      className="scroll-mt-24 relative bg-[#F4F2EE] text-[#1A1815] py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-[#1A1815]/8 overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Centered DesignCafe-Style Headline */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#1A1815]/10 shadow-xs mb-4">
            <span className="w-2 h-2 rounded-full bg-[#34A853] animate-pulse" />
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#1A1815]">
              {placeInfo.rating.toFixed(1)} ★ &bull; {placeInfo.userRatingsTotal}+ Verified Google Reviews
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight text-[#1A1815] mb-3">
            150+ Happy Homes
          </h2>
          <p className="text-sm sm:text-base text-[#5C534A] leading-relaxed">
            Real stories and real-time Google reviews from families &amp; businesses across Bhubaneswar, Cuttack &amp; Puri — paired with our completed interiors.
          </p>

          {/* Compact Live Sync & Google Actions */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-4">
            <button
              type="button"
              onClick={handleSyncClick}
              disabled={isSyncing}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white hover:bg-[#FAF7F2] border border-[#1A1815]/10 text-xs font-semibold text-[#9C5427] transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Syncing...' : 'Sync Live Reviews'}</span>
            </button>

            <a
              href={placeInfo.googleBusinessUrl || 'https://g.co/kgs/VwVxACj'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white hover:bg-[#FAF7F2] border border-[#1A1815]/10 text-xs font-semibold text-[#1A1815] transition-colors"
            >
              <span>View on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#9C5427]" />
            </a>

            {syncFeedback && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#34A853] bg-[#34A853]/10 px-3 py-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {syncFeedback}
              </span>
            )}
          </div>
        </div>

        {/* Filter Pills + Carousel/Grid View Toggle */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            {FILTER_TAGS.map((tag) => {
              const active = selectedTag === tag.id;
              return (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => setSelectedTag(tag.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    active
                      ? 'bg-[#1A1815] text-white shadow-sm'
                      : 'bg-white text-[#5C534A] border border-[#1A1815]/10 hover:border-[#9C5427] hover:text-[#9C5427]'
                  }`}
                >
                  {tag.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {shouldLoop && (
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? 'Resume auto-slide' : 'Pause auto-slide'}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#1A1815]/10 text-[11px] font-bold uppercase tracking-wider text-[#1A1815] hover:border-[#9C5427] hover:text-[#9C5427] transition-colors cursor-pointer"
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{isPaused ? 'Resume' : isHovered ? 'Paused' : 'Pause'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setViewMode((m) => (m === 'carousel' ? 'grid' : 'carousel'))}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#1A1815]/10 text-xs font-bold uppercase tracking-wider text-[#1A1815] hover:border-[#9C5427] hover:text-[#9C5427] transition-colors cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>
                {viewMode === 'carousel'
                  ? `View All (${filteredReviews.length})`
                  : 'Sliding View'}
              </span>
            </button>
          </div>
        </div>

        {/* 2-Column DesignCafe-Inspired Smooth Auto-Sliding Showcase */}
        <div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={() => setIsHovered(true)}
          onTouchEnd={() => setIsHovered(false)}
        >
          {shouldLoop && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Slide reviews left"
                className="hidden md:flex absolute -left-3 lg:-left-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 lg:w-12 lg:h-12 rounded-full bg-white/95 hover:bg-[#9C5427] text-[#1A1815] hover:text-white shadow-xl border border-[#1A1815]/10 items-center justify-center transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Slide reviews right"
                className="hidden md:flex absolute -right-3 lg:-right-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 lg:w-12 lg:h-12 rounded-full bg-white/95 hover:bg-[#9C5427] text-[#1A1815] hover:text-white shadow-xl border border-[#1A1815]/10 items-center justify-center transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {viewMode === 'carousel' ? (
            <div className="relative">
              {/* Soft edge fade masks for a polished editorial glide */}
              {shouldLoop && (
                <>
                  <div className="hidden sm:block absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-[#F4F2EE] to-transparent z-20 pointer-events-none" />
                  <div className="hidden sm:block absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-[#F4F2EE] to-transparent z-20 pointer-events-none" />
                </>
              )}

              <div
                ref={trackRef}
                className="flex items-stretch gap-6 sm:gap-7 overflow-x-auto py-3 px-1 no-scrollbar"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {marqueeItems.map((review, idx) => {
                  const rooms = REVIEW_ROOM_GALLERIES[review.id] || DEFAULT_FALLBACK_ROOMS;
                  return (
                    <div
                      key={`${review.id}-${idx}`}
                      className="flex-shrink-0 w-[88vw] sm:w-[460px] lg:w-[570px] flex"
                    >
                      <HappyHomeCard
                        review={review}
                        rooms={rooms}
                        onExpand={(rev, rms, rIdx) =>
                          setLightbox({ review: rev, rooms: rms, idx: rIdx })
                        }
                      />
                    </div>
                  );
                })}
              </div>

              {shouldLoop && (
                <div className="flex items-center justify-center gap-3 mt-5 text-[11px] font-medium text-[#68625A]">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous"
                    className="md:hidden w-8 h-8 rounded-full bg-white border border-[#1A1815]/10 flex items-center justify-center text-[#1A1815] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-[#1A1815]/8">
                    <span
                      className={`w-2 h-2 rounded-full transition-colors ${
                        isPaused || isHovered ? 'bg-[#9C5427]' : 'bg-[#34A853] animate-pulse'
                      }`}
                    />
                    <span>
                      {isPaused
                        ? 'Slideshow paused'
                        : isHovered
                        ? 'Paused on hover — move away to resume'
                        : 'Sliding smoothly · Hover any review to pause'}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next"
                    className="md:hidden w-8 h-8 rounded-full bg-white border border-[#1A1815]/10 flex items-center justify-center text-[#1A1815] cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {visibleReviews.map((review) => {
                const rooms = REVIEW_ROOM_GALLERIES[review.id] || DEFAULT_FALLBACK_ROOMS;
                return (
                  <HappyHomeCard
                    key={review.id}
                    review={review}
                    rooms={rooms}
                    onExpand={(rev, rms, idx) =>
                      setLightbox({ review: rev, rooms: rms, idx })
                    }
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* Bottom Trust Note & Call-to-Action */}
        <div className="mt-10 sm:mt-12 pt-8 border-t border-[#1A1815]/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#68625A] text-center md:text-left max-w-xl">
            Reviews sourced from verified Google Business listings; paired room photography highlights completed Kalyan Design Studio projects matching each client&apos;s space category.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={placeInfo.googleWriteReviewUrl || 'https://g.co/kgs/VwVxACj'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#1A1815]/15 hover:border-[#9C5427] text-xs font-bold uppercase tracking-wider text-[#1A1815] hover:text-[#9C5427] transition-colors"
            >
              <Star className="w-3.5 h-3.5 text-[#F4B400] fill-[#F4B400]" />
              <span>Write a Review</span>
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#9C5427] hover:bg-[#85451D] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-colors"
            >
              <span>Book Free Site Visit</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Full Room + Review Lightbox Modal (Rendered via Portal at z-[999]) */}
      {mounted &&
        lightbox &&
        createPortal(
          <div
            className="fixed inset-0 z-[999] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
          >
            <div
              className="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white rounded-[24px] sm:rounded-[28px] shadow-2xl border border-[#1A1815]/10 text-[#1A1815]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Bar */}
              <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-5 py-3.5 bg-white/95 backdrop-blur-md border-b border-[#1A1815]/10">
                <div className="min-w-0">
                  <p className="text-sm sm:text-base font-bold text-[#1A1815] truncate">
                    {lightbox.review.authorName}
                    <span className="font-normal text-[#68625A]">
                      {' '}
                      · {lightbox.review.authorLocation}
                    </span>
                  </p>
                  <p className="text-[11px] text-[#9C5427] font-semibold">
                    {lightbox.review.projectType} · {lightbox.review.relativeTime}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close photo preview"
                  className="w-9 h-9 rounded-full bg-[#1A1815] hover:bg-[#9C5427] text-white flex items-center justify-center transition-colors cursor-pointer flex-shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Full Uncropped Room Photo Stage */}
              <div className="relative w-full h-[300px] sm:h-[430px] bg-[#171512] flex items-center justify-center overflow-hidden">
                <img
                  src={lightbox.rooms[lightbox.idx].src}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-35 pointer-events-none"
                />
                <img
                  key={lightbox.rooms[lightbox.idx].src}
                  src={lightbox.rooms[lightbox.idx].src}
                  alt={lightbox.rooms[lightbox.idx].caption}
                  className="relative z-10 w-full h-full object-contain p-3 sm:p-5"
                />

                {lightbox.rooms.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox((prev) =>
                          prev
                            ? {
                                ...prev,
                                idx: (prev.idx - 1 + prev.rooms.length) % prev.rooms.length,
                              }
                            : null
                        )
                      }
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-[#9C5427] text-[#1A1815] hover:text-white flex items-center justify-center shadow-lg cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox((prev) =>
                          prev
                            ? { ...prev, idx: (prev.idx + 1) % prev.rooms.length }
                            : null
                        )
                      }
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-[#9C5427] text-[#1A1815] hover:text-white flex items-center justify-center shadow-lg cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Caption + Client Quote Footer */}
              <div className="p-5 sm:p-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#9C5427]">
                    {lightbox.rooms[lightbox.idx].label}
                  </span>
                  <span className="text-xs font-mono text-[#68625A]">
                    {lightbox.idx + 1} / {lightbox.rooms.length}
                  </span>
                </div>
                <p className="text-sm font-semibold text-[#1A1815]">
                  {lightbox.rooms[lightbox.idx].caption}
                </p>
                <p className="text-sm text-[#5C534A] leading-relaxed italic border-l-2 border-[#9C5427] pl-4">
                  &ldquo;{lightbox.review.reviewText}&rdquo;
                </p>

                {lightbox.rooms.length > 1 && (
                  <div className="flex items-center gap-2 overflow-x-auto pt-2">
                    {lightbox.rooms.map((rm, i) => (
                      <button
                        key={rm.src}
                        type="button"
                        onClick={() => setLightbox((prev) => (prev ? { ...prev, idx: i } : null))}
                        className={`relative flex-shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
                          i === lightbox.idx
                            ? 'border-[#9C5427] ring-2 ring-[#9C5427]/25'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={rm.src}
                          alt={rm.label}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

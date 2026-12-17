'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import BrandLogoVideo from './BrandLogoVideo';

/**
 * Full-clarity brand intro splash shown on landing page load (Option 3),
 * then smoothly shrinks into the Navbar logo slot so Option 1 takes over.
 */
export default function BrandIntroSplash() {
  const [visible, setVisible] = useState(true);
  const [shrinking, setShrinking] = useState(false);
  const [flyTransform, setFlyTransform] = useState<string>('translate3d(0px, 0px, 0) scale(1)');
  const cardRef = useRef<HTMLDivElement>(null);

  const dismiss = useCallback(() => {
    if (shrinking) return;

    const cardEl = cardRef.current;
    const navbarLogoEl = document.querySelector<HTMLElement>('[data-navbar-logo]');

    if (cardEl && navbarLogoEl) {
      const cardRect = cardEl.getBoundingClientRect();
      const targetRect = navbarLogoEl.getBoundingClientRect();

      if (cardRect.width > 0 && targetRect.width > 0) {
        const dx =
          targetRect.left + targetRect.width / 2 - (cardRect.left + cardRect.width / 2);
        const dy =
          targetRect.top + targetRect.height / 2 - (cardRect.top + cardRect.height / 2);
        const scale = targetRect.width / cardRect.width;
        setFlyTransform(`translate3d(${dx}px, ${dy}px, 0) scale(${scale})`);
      } else {
        setFlyTransform('translate3d(-32vw, -38vh, 0) scale(0.28)');
      }
    } else {
      setFlyTransform('translate3d(-32vw, -38vh, 0) scale(0.28)');
    }

    setShrinking(true);
    window.setTimeout(() => setVisible(false), 680);
  }, [shrinking]);

  useEffect(() => {
    // Safety fallback in case video playback is blocked or stalls
    const fallbackTimer = window.setTimeout(dismiss, 16000);
    return () => window.clearTimeout(fallbackTimer);
  }, [dismiss]);

  if (!visible) return null;

  return (
    <div
      onClick={dismiss}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center px-4 select-none ${
        shrinking ? 'pointer-events-none' : 'cursor-pointer'
      }`}
      aria-label="Kalyan Design Studio Intro"
    >
      {/* Light-white backdrop that fades away as the logo shrinks into the navbar */}
      <div
        className={`absolute inset-0 bg-[#FAF8F5] transition-opacity duration-500 ease-out ${
          shrinking ? 'opacity-0' : 'opacity-100'
        }`}
      />

      <div
        ref={cardRef}
        onClick={(e) => e.stopPropagation()}
        style={{
          transform: flyTransform,
          transition:
            'transform 650ms cubic-bezier(0.22, 1, 0.36, 1), border-radius 650ms ease, box-shadow 650ms ease',
        }}
        className={`relative z-10 w-full max-w-xl aspect-video bg-[#FAF8F5] border border-[#9C5427]/35 overflow-hidden flex items-center justify-center will-change-transform ${
          shrinking
            ? 'rounded-xl shadow-md'
            : 'rounded-3xl shadow-[0_24px_60px_rgba(26,24,21,0.12)]'
        }`}
      >
        <BrandLogoVideo
          loop={false}
          onEnded={dismiss}
          className="w-full h-full object-contain scale-[1.35] origin-center"
        />
      </div>

      <button
        type="button"
        onClick={dismiss}
        className={`relative z-10 mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#9C5427] hover:bg-[#85451D] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-all duration-300 cursor-pointer ${
          shrinking ? 'opacity-0 translate-y-2' : 'opacity-100'
        }`}
      >
        <span>Enter Studio</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

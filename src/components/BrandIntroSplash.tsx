'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import BrandLogoVideo from './BrandLogoVideo';

/**
 * Full-clarity brand intro splash shown on landing page load.
 * Plays the animated logo once at large size and auto-dismisses on completion
 * or immediately when the visitor clicks "Enter Studio".
 */
export default function BrandIntroSplash() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  const dismiss = () => {
    setFading(true);
    window.setTimeout(() => setVisible(false), 500);
  };

  useEffect(() => {
    // Safety fallback in case video playback is blocked or stalls
    const fallbackTimer = window.setTimeout(dismiss, 16000);
    return () => window.clearTimeout(fallbackTimer);
  }, []);

  if (!visible) return null;

  return (
    <div
      onClick={dismiss}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAF8F5] px-4 transition-opacity duration-500 cursor-pointer select-none ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-label="Kalyan Design Studio Intro"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl aspect-video rounded-3xl bg-[#FAF8F5] border border-[#9C5427]/30 shadow-[0_24px_60px_rgba(26,24,21,0.12)] overflow-hidden flex items-center justify-center"
      >
        <BrandLogoVideo
          loop={false}
          onEnded={dismiss}
          className="w-full h-full object-contain scale-[1.30] origin-center"
        />
      </div>

      <button
        type="button"
        onClick={dismiss}
        className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#9C5427] hover:bg-[#85451D] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-all cursor-pointer"
      >
        <span>Enter Studio</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

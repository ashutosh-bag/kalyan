'use client';

import React, { useEffect, useRef } from 'react';

interface BrandLogoVideoProps {
  className?: string;
  loop?: boolean;
  onEnded?: () => void;
}

const LOGO_VIDEO_SRC =
  '/images/logo/WhatsApp%20Video%202026-12-16%20at%2010.24.56%20PM.mp4';

/**
 * Muted, inline, continuously looping brand logo video with autoplay recovery
 * across SSR hydration and browser tab visibility changes.
 */
export default function BrandLogoVideo({
  className = '',
  loop = true,
  onEnded,
}: BrandLogoVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    // Enforce muted properties on the DOM node so browsers allow autoplay reliably
    el.defaultMuted = true;
    el.muted = true;

    const ensurePlaying = () => {
      if (el.paused) {
        void el.play().catch(() => {});
      }
    };

    ensurePlaying();

    const handleVisibility = () => {
      if (!document.hidden) {
        ensurePlaying();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={LOGO_VIDEO_SRC}
      autoPlay
      loop={loop}
      muted
      playsInline
      preload="auto"
      disablePictureInPicture
      onEnded={onEnded}
      aria-label="Kalyan Design Studio Animated Logo"
      className={`block pointer-events-none select-none ${className}`}
    />
  );
}

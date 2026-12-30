'use client';

import React, { useEffect, useRef } from 'react';

interface BrandLogoVideoProps {
  className?: string;
}

const LOGO_VIDEO_SRC = '/images/logo/kds-logo.webm';

/**
 * Muted, inline, continuously looping brand logo video with autoplay recovery
 * and IntersectionObserver pause when scrolled offscreen to save GPU/battery.
 */
export default function BrandLogoVideo({ className = '' }: BrandLogoVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    el.defaultMuted = true;
    el.muted = true;

    let isVisible = true;

    const syncPlayback = () => {
      if (isVisible && !document.hidden) {
        if (el.paused) {
          void el.play().catch(() => {});
        }
      } else if (!el.paused) {
        el.pause();
      }
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting;
              syncPlayback();
            },
            { threshold: 0.05 }
          )
        : null;

    observer?.observe(el);
    syncPlayback();

    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={LOGO_VIDEO_SRC}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      disablePictureInPicture
      aria-label="Kalyan Design Studio Animated Logo"
      className={`block pointer-events-none select-none ${className}`}
    />
  );
}

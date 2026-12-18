'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';

interface ZoomablePhotoProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  onExpand?: () => void;
  isExpanded?: boolean;
}

const MIN_SCALE = 1;
const MAX_SCALE = 3.5;

function clampZoomOffset(
  el: HTMLDivElement | null,
  nx: number,
  ny: number,
  targetScale: number
) {
  if (!el || targetScale <= 1) return { x: 0, y: 0 };
  const maxX = ((targetScale - 1) * el.clientWidth) / 2;
  const maxY = ((targetScale - 1) * el.clientHeight) / 2;
  return {
    x: Math.max(-maxX, Math.min(maxX, nx)),
    y: Math.max(-maxY, Math.min(maxY, ny)),
  };
}

/**
 * Interactive photo viewport supporting click-to-zoom, button zoom (+/-),
 * scroll-wheel zoom, and pointer drag-to-pan when zoomed in.
 * Remounts cleanly whenever `src` changes so zoom state resets without effects.
 */
export default function ZoomablePhoto(props: ZoomablePhotoProps) {
  return <ZoomablePhotoInner key={props.src} {...props} />;
}

function ZoomablePhotoInner({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-contain',
  onExpand,
  isExpanded = false,
}: ZoomablePhotoProps) {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef(1);
  const dragStartRef = useRef<{ x: number; y: number; origX: number; origY: number } | null>(null);
  const didDragRef = useRef(false);

  const applyScale = (next: number) => {
    const clamped = Math.max(MIN_SCALE, Math.min(MAX_SCALE, Number(next.toFixed(2))));
    scaleRef.current = clamped;
    setScale(clamped);
    setOffset((prev) => clampZoomOffset(containerRef.current, prev.x, prev.y, clamped));
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.25 : -0.25;
      const next = Math.max(
        MIN_SCALE,
        Math.min(MAX_SCALE, Number((scaleRef.current + delta).toFixed(2)))
      );
      scaleRef.current = next;
      setScale(next);
      setOffset((prev) => clampZoomOffset(el, prev.x, prev.y, next));
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const handleZoomIn = (e: React.MouseEvent) => {
    e.stopPropagation();
    applyScale(scale + 0.5);
  };

  const handleZoomOut = (e: React.MouseEvent) => {
    e.stopPropagation();
    applyScale(scale - 0.5);
  };

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    applyScale(1);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    didDragRef.current = false;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
    if (scale > 1) {
      setDragging(true);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragStartRef.current || scale <= 1) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      didDragRef.current = true;
    }
    setOffset(
      clampZoomOffset(
        containerRef.current,
        dragStartRef.current.origX + dx,
        dragStartRef.current.origY + dy,
        scale
      )
    );
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragging) {
      setDragging(false);
      try {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {
        // ignore if capture was already released
      }
    }
    if (!didDragRef.current) {
      if (scale === 1) {
        applyScale(2);
      } else {
        applyScale(1);
      }
    }
    dragStartRef.current = null;
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      className={`relative overflow-hidden select-none touch-none ${
        scale > 1 ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
      } ${className}`}
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
          transition: dragging ? 'none' : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className={`${imgClassName} will-change-transform pointer-events-none`}
      />

      {/* Zoom Controls HUD */}
      <div
        onPointerDown={(e) => e.stopPropagation()}
        onPointerUp={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
        className="absolute bottom-3 right-3 z-20 flex items-center gap-1 px-2 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-white shadow-lg"
      >
        <button
          type="button"
          onClick={handleZoomOut}
          disabled={scale <= MIN_SCALE}
          className="p-1 rounded-full hover:bg-white/15 disabled:opacity-35 transition-colors cursor-pointer"
          title="Zoom Out"
          aria-label="Zoom Out"
        >
          <ZoomOut className="w-3.5 h-3.5" />
        </button>

        <span className="text-[10px] font-mono font-bold px-1.5 min-w-[38px] text-center">
          {Math.round(scale * 100)}%
        </span>

        <button
          type="button"
          onClick={handleZoomIn}
          disabled={scale >= MAX_SCALE}
          className="p-1 rounded-full hover:bg-white/15 disabled:opacity-35 transition-colors cursor-pointer"
          title="Zoom In"
          aria-label="Zoom In"
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </button>

        {scale > 1 && (
          <button
            type="button"
            onClick={handleReset}
            className="p-1 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
            title="Reset Zoom"
            aria-label="Reset Zoom"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}

        {onExpand && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onExpand();
            }}
            className="p-1 rounded-full hover:bg-white/15 transition-colors cursor-pointer border-l border-white/20 pl-1.5 ml-0.5"
            title={isExpanded ? 'Exit Fullscreen' : 'Fullscreen View'}
            aria-label={isExpanded ? 'Exit Fullscreen' : 'Fullscreen View'}
          >
            {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>
    </div>
  );
}

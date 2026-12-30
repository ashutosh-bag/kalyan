'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

declare global {
  interface Window {
    __KDS_RESTORE_Y__?: number;
  }
}

const STORAGE_PREFIX = 'kds_scroll:';

const normalizePath = (p: string | null | undefined) => {
  const cleaned = (p || '/').replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
};

const instantScrollTo = (top: number) => {
  try {
    window.scrollTo({ top, left: 0, behavior: 'instant' });
  } catch {
    window.scrollTo(0, top);
  }
};

export function clearSavedScroll(pathname?: string) {
  try {
    const key = `${STORAGE_PREFIX}${normalizePath(pathname ?? window.location.pathname)}`;
    window.sessionStorage.setItem(key, '0');
  } catch {
    // Ignore storage errors (private browsing / restricted environments)
  }
}

export default function ScrollPersistence() {
  const pathname = usePathname();
  const hasHandledInitialReload = useRef(false);

  useEffect(() => {
    const currentKey = `${STORAGE_PREFIX}${normalizePath(pathname)}`;
    let isRestoring = false;
    let cancelTimers: number[] = [];
    let debounceTimer: number | null = null;

    const saveCurrentScroll = () => {
      if (isRestoring) return;
      try {
        window.sessionStorage.setItem(currentKey, String(Math.round(window.scrollY)));
      } catch {
        // Ignore storage errors
      }
    };

    const cleanupRestore = () => {
      if (!isRestoring) return;
      isRestoring = false;
      for (const id of cancelTimers) {
        window.clearTimeout(id);
      }
      cancelTimers = [];
      try {
        if ('scrollRestoration' in window.history) {
          window.history.scrollRestoration = 'auto';
        }
      } catch {
        // Ignore
      }
      delete window.__KDS_RESTORE_Y__;
    };

    // Only restore saved scroll position on a real browser reload (F5 / Ctrl+R / pull-to-refresh)
    if (!hasHandledInitialReload.current) {
      hasHandledInitialReload.current = true;
      const navEntry = performance.getEntriesByType('navigation')[0] as
        | PerformanceNavigationTiming
        | undefined;
      const isReload = navEntry?.type === 'reload';

      let targetY: number | null = null;
      if (typeof window.__KDS_RESTORE_Y__ === 'number' && Number.isFinite(window.__KDS_RESTORE_Y__)) {
        targetY = window.__KDS_RESTORE_Y__;
      } else if (isReload) {
        try {
          const raw = window.sessionStorage.getItem(currentKey);
          if (raw !== null) {
            const parsed = Number(raw);
            if (Number.isFinite(parsed) && parsed > 0) {
              targetY = parsed;
            }
          }
        } catch {
          // Ignore storage errors
        }
      }

      if (isReload && targetY !== null && targetY > 0) {
        isRestoring = true;
        try {
          if ('scrollRestoration' in window.history) {
            window.history.scrollRestoration = 'manual';
          }
          // Strip any stale hash (e.g. #home, #packages, #360-view) so browser doesn't jump away on reload
          if (window.location.hash) {
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
          }
        } catch {
          // Ignore
        }

        const applyRestore = () => {
          if (!isRestoring || targetY === null) return;
          if (Math.abs(window.scrollY - targetY) > 4) {
            instantScrollTo(targetY);
          }
        };

        applyRestore();
        const rafId = window.requestAnimationFrame(applyRestore);
        cancelTimers.push(
          window.setTimeout(applyRestore, 100),
          window.setTimeout(applyRestore, 300),
          window.setTimeout(applyRestore, 650),
          window.setTimeout(() => {
            applyRestore();
            cleanupRestore();
          }, 1200)
        );

        const handleLoad = () => {
          applyRestore();
          const settleId = window.setTimeout(() => {
            applyRestore();
            cleanupRestore();
          }, 150);
          cancelTimers.push(settleId);
        };

        const handleUserInteract = () => {
          cleanupRestore();
        };

        const handleKeyInteract = (e: KeyboardEvent) => {
          if (
            e.key === 'ArrowDown' ||
            e.key === 'ArrowUp' ||
            e.key === 'PageDown' ||
            e.key === 'PageUp' ||
            e.key === 'Home' ||
            e.key === 'End' ||
            e.key === ' '
          ) {
            cleanupRestore();
          }
        };

        if (document.readyState === 'complete') {
          handleLoad();
        } else {
          window.addEventListener('load', handleLoad, { once: true });
        }

        window.addEventListener('wheel', handleUserInteract, { passive: true, once: true });
        window.addEventListener('touchmove', handleUserInteract, { passive: true, once: true });
        window.addEventListener('pointerdown', handleUserInteract, { passive: true, once: true });
        window.addEventListener('keydown', handleKeyInteract, { passive: true });

        // Clean up restore listeners on unmount
        const onScroll = () => {
          if (isRestoring) return;
          // Clear sticky #home hash once user scrolls away from top so future refreshes stay clean
          if (window.scrollY > 120 && window.location.hash === '#home') {
            try {
              window.history.replaceState(null, '', window.location.pathname + window.location.search);
            } catch {
              // Ignore
            }
          }
          if (debounceTimer !== null) window.clearTimeout(debounceTimer);
          debounceTimer = window.setTimeout(saveCurrentScroll, 80);
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('pagehide', saveCurrentScroll);
        window.addEventListener('beforeunload', saveCurrentScroll);

        return () => {
          window.cancelAnimationFrame(rafId);
          cleanupRestore();
          if (debounceTimer !== null) window.clearTimeout(debounceTimer);
          window.removeEventListener('load', handleLoad);
          window.removeEventListener('wheel', handleUserInteract);
          window.removeEventListener('touchmove', handleUserInteract);
          window.removeEventListener('pointerdown', handleUserInteract);
          window.removeEventListener('keydown', handleKeyInteract);
          window.removeEventListener('scroll', onScroll);
          window.removeEventListener('pagehide', saveCurrentScroll);
          window.removeEventListener('beforeunload', saveCurrentScroll);
        };
      }
    }

    const onScroll = () => {
      // Clear sticky #home hash once user scrolls away from top so future refreshes stay clean
      if (window.scrollY > 120 && window.location.hash === '#home') {
        try {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        } catch {
          // Ignore
        }
      }
      if (debounceTimer !== null) window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(saveCurrentScroll, 80);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pagehide', saveCurrentScroll);
    window.addEventListener('beforeunload', saveCurrentScroll);

    return () => {
      saveCurrentScroll();
      if (debounceTimer !== null) window.clearTimeout(debounceTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pagehide', saveCurrentScroll);
      window.removeEventListener('beforeunload', saveCurrentScroll);
    };
  }, [pathname]);

  return null;
}

'use client';

import { useEffect } from 'react';

/**
 * ScrollToTop — on mobile devices, whenever the site is reloaded,
 * directs the user straight to the Hero section at the top of the mobile page
 * without affecting desktop scroll mechanics.
 */
export default function ScrollToTop() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const checkIsMobile = () => {
      const isNarrow = window.innerWidth <= 960;
      const isTouch =
        'ontouchstart' in window ||
        (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0 && window.innerWidth <= 1024);
      return isNarrow || isTouch;
    };

    if (!checkIsMobile()) {
      // Desktop version: do nothing, leave desktop 100% untouched
      return;
    }

    // Force manual scroll restoration on mobile so browser doesn't retain old scroll position
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }

    // If there's an anchor hash pointing to a sub-section on reload, remove it on mobile
    if (window.location.hash) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }

    const scrollToHero = () => {
      if (!checkIsMobile()) return;
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      const hero = document.getElementById('hero');
      if (hero) {
        hero.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
    };

    // Immediate jump
    scrollToHero();

    // Mobile browsers (Safari/Chrome) often asynchronously restore scroll positions
    // at multiple stages during hydration or load. Multi-tick overrides ensure
    // the user reliably lands on the Hero section.
    const timers = [10, 50, 150, 300, 500, 800, 1200].map((delay) =>
      setTimeout(scrollToHero, delay)
    );

    // Also trigger on pageshow (handles back/forward cache and reload events)
    const handlePageShow = () => {
      if (checkIsMobile()) {
        scrollToHero();
      }
    };

    // On mobile beforeunload, reset scroll so browser doesn't save scrolled position for reload
    const handleBeforeUnload = () => {
      if (checkIsMobile()) {
        window.scrollTo(0, 0);
      }
    };

    window.addEventListener('pageshow', handlePageShow);
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      timers.forEach((id) => clearTimeout(id));
      window.removeEventListener('pageshow', handlePageShow);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  return null;
}

'use client';

import { useEffect } from 'react';

/**
 * ScrollToTop — on every page load / reload, disables browser scroll
 * restoration and snaps back to the Hero section (the very top).
 */
export default function ScrollToTop() {
  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    // Instantly jump to the very top — Hero is the first section
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  return null;
}

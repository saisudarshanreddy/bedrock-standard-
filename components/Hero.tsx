'use client';

import React, { useEffect, useState, useContext } from 'react';
import { PovContext } from './PovWorld';

const Hero: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const { isMobile } = useContext(PovContext);

  useEffect(() => {
    if (isMobile) return;

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const windowHeight = window.innerHeight || 800;
          // Progress from 0 (top) to 1 (past hero, around 600px scroll)
          const progress = Math.min(1, Math.max(0, scrollY / (windowHeight * 0.75)));
          setScrollProgress(progress);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobile]);

  // Compute dynamic dissolve styling for desktop 3D camera
  const opacity = isMobile ? 1 : Math.max(0, 1 - scrollProgress * 1.35);
  const translateY = isMobile ? 0 : -scrollProgress * 90;
  const scale = isMobile ? 1 : 1 - scrollProgress * 0.08;
  const blur = isMobile ? 0 : scrollProgress * 8;
  const pointerEvents = opacity <= 0.05 ? 'none' : 'auto';

  return (
    <section className="hero" id="hero" aria-label="Hero section">
      <div
        className="hero__content"
        style={{
          opacity,
          transform: `translateY(${translateY}px) scale(${scale})`,
          filter: blur > 0.5 ? `blur(${blur}px)` : 'none',
          pointerEvents,
          transition: 'opacity 0.1s linear, transform 0.1s linear, filter 0.1s linear',
        }}
      >
        <div className="hero__badge">
          {!isMobile && <span className="hero__badge-pulse"></span>}
          <p className="hero__subtitle">A Global Growth Enterprise</p>
        </div>

        <h1 className="hero__headline">
          MAKE<br />
          {isMobile ? 'BETTER' : <>BE<span className="hero__t-gap">T</span>TER</>}<br />
          DECISIONS<span className="hero__headline-dot">.</span>
        </h1>

        <p className="hero__description">
          {isMobile ? (
            <>We help businesses make better decisions<br className="mobile-break" /> and build enduring businesses.</>
          ) : (
            'We architect resilient foundations, digital systems, and growth strategies for visionary organizations to build enduring value.'
          )}
        </p>

        {isMobile && (
          <a href="#our-method" className="hero__mobile-explore-btn">
            <span>EXPLORE OUR APPROACH</span>
            <span className="hero__mobile-explore-arrow">→</span>
          </a>
        )}


      </div>

      {/* Dynamic Telemetry / Scroll Indicator */}
      <div
        className="hero__scroll-indicator"
        aria-hidden="true"
        style={{
          opacity: Math.max(0, 1 - scrollProgress * 2),
          transform: `translateY(calc(-50% + ${-scrollProgress * 40}px))`,
          pointerEvents: opacity <= 0.05 ? 'none' : 'auto',
        }}
      >
        <span className="hero__scroll-coord">SYS // 00.01N</span>
        <span className="hero__scroll-text">SCROLL TO TRAVERSE</span>
        <div className="hero__scroll-line"></div>
        <span className="hero__scroll-arrow">↓</span>
      </div>
    </section>
  );
};

export default Hero;


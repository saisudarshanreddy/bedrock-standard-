"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const Navbar: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (e.clientY <= 120) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    // Also show at the very top of the page
    const handleScroll = () => {
      if (window.scrollY === 0) {
        setIsVisible(true);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    
    // Initial check
    if (window.scrollY === 0) setIsVisible(true);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string, targetZ: number) => {
    e.preventDefault();
    const isMobile = window.innerWidth <= 768;

    if (isMobile) {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      const MathMax = Math.max(1, 90000 - window.innerHeight);
      const progress = targetZ / 130000;
      const targetScrollY = progress * MathMax;
      
      window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
    }
  };

  return (
    <header className={`navbar ${isVisible ? 'navbar--visible' : 'navbar--hidden'}`} role="banner">
      <Link href="/" className="navbar__logo" aria-label="Bedrock Standard Home">
        <img src="/assets/bedrock standard logo.webp" alt="Bedrock Standard" style={{ height: '110px', width: 'auto', transform: 'scale(1.7)', transformOrigin: 'left center' }} className="navbar__logo-image" />
      </Link>

      <nav className="navbar__nav" role="navigation" aria-label="Main navigation">
        <a href="#our-method" onClick={(e) => handleNavClick(e, 'our-method', 10000)} className="navbar__link" id="nav-method">OUR METHOD</a>
        <a href="#our-outcomes" onClick={(e) => handleNavClick(e, 'our-outcomes', 117000)} className="navbar__link" id="nav-outcomes">OUR OUTCOMES</a>
        <a href="#audit" onClick={(e) => handleNavClick(e, 'audit', 80000)} className="navbar__link" id="nav-audit">AUDIT</a>
        <a href="#experience-us" onClick={(e) => handleNavClick(e, 'experience-us', 90000)} className="navbar__link" id="nav-experience">EXPERIENCE US</a>
        <a href="#the-mandate" onClick={(e) => handleNavClick(e, 'the-mandate', 107000)} className="navbar__link" id="nav-mandate">THE MANDATE</a>
      </nav>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Link href="/landing" className="navbar__cta" id="nav-cta">
          CONTACT US
          <svg className="navbar__cta-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>

        <button
          className="navbar__mobile-toggle"
          aria-label="Toggle navigation menu"
          id="mobile-menu-toggle"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;

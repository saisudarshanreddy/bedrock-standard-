'use client';

import React, { useContext } from 'react';
import PovTitleOverlay from './PovTitleOverlay';
import { PovContext } from './PovWorld';

export default function StructureLedger() {
  const { isMobile } = useContext(PovContext);

  if (isMobile) {
    return (
      <div className="structure-ledger-section structure-ledger-mobile-section" id="our-outcomes">
        <PovTitleOverlay style={{ width: '100%' }}>
          <div className="mandate-header-row">
            <div className="mandate-number">
              02
              <div className="mandate-number-dot"></div>
            </div>
            <div className="mandate-eyebrow">The Structure</div>
            <h2 className="mandate-title commercial-title">
              Commercial Structures<span className="mandate-title-dot">.</span>
            </h2>
            <div className="structure-intro">
              <p>The mandate determines the structure.</p>
              <p>Different mandates require different commercial arrangements.</p>
              <p>The commercial structure determines how the work is paid for.</p>
              <p className="structure-highlight">Clear terms. Aligned intent. Built to last.</p>
            </div>
          </div>
        </PovTitleOverlay>

        {/* Mobile Single Paper Sheet (Page 02) */}
        <div className="mobile-ledger-container">
          <div className="mobile-ledger-paper">
            {/* Defs for paper texture & rings */}
            <svg width="0" height="0" style={{ position: 'absolute' }}>
              <defs>
                <filter id="mPaperTexture" x="0%" y="0%" width="100%" height="100%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" seed="2" result="noise" />
                  <feColorMatrix type="matrix" values="1 0 0 0 0  0 0.95 0 0 0  0 0.85 0 0 0  0 0 0 0.22 0" in="noise" result="coloredNoise" />
                  <feBlend in="SourceGraphic" in2="coloredNoise" mode="multiply" />
                </filter>
                <linearGradient id="mRingMetal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2c2c2c" />
                  <stop offset="18%" stopColor="#888888" />
                  <stop offset="42%" stopColor="#f0f0f0" />
                  <stop offset="55%" stopColor="#ffffff" />
                  <stop offset="75%" stopColor="#9a9a9a" />
                  <stop offset="100%" stopColor="#202020" />
                </linearGradient>
                <linearGradient id="mRingHighlight" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="white" stopOpacity="0" />
                  <stop offset="40%" stopColor="white" stopOpacity="0.9" />
                  <stop offset="60%" stopColor="white" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="white" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>

            {/* Paper Texture SVG Overlay */}
            <svg className="mobile-ledger-texture-svg" viewBox="0 0 400 700" preserveAspectRatio="none" aria-hidden="true">
              <rect width="400" height="700" fill="#dacba6" filter="url(#mPaperTexture)" />
            </svg>

            {/* Paper Content */}
            <div className="mobile-ledger-content">
              {/* Header */}
              <div className="mobile-ledger-header">
                <span className="mobile-ledger-hdr-left">COMMERCIAL STRUCTURES</span>
                <span className="mobile-ledger-hdr-right">PAYMENT MODELS</span>
              </div>

              {/* 5 Rows */}
              <div className="mobile-ledger-list">
                {/* 01 / FIXED FEE */}
                <div className="mobile-ledger-row">
                  <div className="mobile-ledger-ring" aria-hidden="true">
                    <svg viewBox="0 0 28 34" width="28" height="34" fill="none">
                      <ellipse cx="20" cy="17" rx="3.5" ry="9" fill="#ab9b7c" />
                      <ellipse cx="20" cy="17" rx="2.5" ry="8" fill="#110d09" />
                      <path d="M 1,17 C 7,7 15,8 20,17" stroke="rgba(0,0,0,0.55)" strokeWidth="5" filter="blur(1.5px)" transform="translate(1, 4)" />
                      <path d="M 0,17 C 6,5 15,6 20,17" stroke="url(#mRingMetal)" strokeWidth="3.5" strokeLinecap="round" />
                      <path d="M 1,15 C 6,6 14,7 19,16" stroke="url(#mRingHighlight)" strokeWidth="1.2" strokeLinecap="round" />
                      <ellipse cx="20" cy="17" rx="1.5" ry="4" fill="rgba(0,0,0,0.6)" />
                    </svg>
                  </div>
                  <div className="mobile-ledger-num">01 /</div>
                  <div className="mobile-ledger-details">
                    <h4 className="mobile-ledger-title">FIXED FEE</h4>
                    <span className="mobile-ledger-sub">A DEFINED SCOPE.</span>
                    <p className="mobile-ledger-desc">One agreed fee for the defined work.</p>
                  </div>
                  <div className="mobile-ledger-bullets">
                    <ul>
                      <li>• Scope</li>
                      <li>• Deliverables</li>
                      <li>• Agreed Fee</li>
                    </ul>
                  </div>
                </div>

                {/* 02 / RETAINER */}
                <div className="mobile-ledger-row">
                  <div className="mobile-ledger-ring" aria-hidden="true">
                    <svg viewBox="0 0 28 34" width="28" height="34" fill="none">
                      <ellipse cx="20" cy="17" rx="3.5" ry="9" fill="#ab9b7c" />
                      <ellipse cx="20" cy="17" rx="2.5" ry="8" fill="#110d09" />
                      <path d="M 1,17 C 7,7 15,8 20,17" stroke="rgba(0,0,0,0.55)" strokeWidth="5" filter="blur(1.5px)" transform="translate(1, 4)" />
                      <path d="M 0,17 C 6,5 15,6 20,17" stroke="url(#mRingMetal)" strokeWidth="3.5" strokeLinecap="round" />
                      <path d="M 1,15 C 6,6 14,7 19,16" stroke="url(#mRingHighlight)" strokeWidth="1.2" strokeLinecap="round" />
                      <ellipse cx="20" cy="17" rx="1.5" ry="4" fill="rgba(0,0,0,0.6)" />
                    </svg>
                  </div>
                  <div className="mobile-ledger-num">02 /</div>
                  <div className="mobile-ledger-details">
                    <h4 className="mobile-ledger-title">RETAINER</h4>
                    <span className="mobile-ledger-sub">ONGOING INVOLVEMENT.</span>
                    <p className="mobile-ledger-desc">A recurring fee for continued involvement.</p>
                  </div>
                  <div className="mobile-ledger-bullets">
                    <ul>
                      <li>• Ongoing Support</li>
                      <li>• Agreed Period</li>
                      <li>• Recurring Fee</li>
                    </ul>
                  </div>
                </div>

                {/* 03 / PERFORMANCE */}
                <div className="mobile-ledger-row">
                  <div className="mobile-ledger-ring" aria-hidden="true">
                    <svg viewBox="0 0 28 34" width="28" height="34" fill="none">
                      <ellipse cx="20" cy="17" rx="3.5" ry="9" fill="#ab9b7c" />
                      <ellipse cx="20" cy="17" rx="2.5" ry="8" fill="#110d09" />
                      <path d="M 1,17 C 7,7 15,8 20,17" stroke="rgba(0,0,0,0.55)" strokeWidth="5" filter="blur(1.5px)" transform="translate(1, 4)" />
                      <path d="M 0,17 C 6,5 15,6 20,17" stroke="url(#mRingMetal)" strokeWidth="3.5" strokeLinecap="round" />
                      <path d="M 1,15 C 6,6 14,7 19,16" stroke="url(#mRingHighlight)" strokeWidth="1.2" strokeLinecap="round" />
                      <ellipse cx="20" cy="17" rx="1.5" ry="4" fill="rgba(0,0,0,0.6)" />
                    </svg>
                  </div>
                  <div className="mobile-ledger-num">03 /</div>
                  <div className="mobile-ledger-details">
                    <h4 className="mobile-ledger-title">PERFORMANCE</h4>
                    <span className="mobile-ledger-sub">OUTCOME ALIGNED.</span>
                    <p className="mobile-ledger-desc">A variable component tied to agreed outcomes.</p>
                  </div>
                  <div className="mobile-ledger-bullets">
                    <ul>
                      <li>• Agreed Outcomes</li>
                      <li>• Performance Component</li>
                      <li>• Variable Fee</li>
                    </ul>
                  </div>
                </div>

                {/* 04 / EQUITY */}
                <div className="mobile-ledger-row">
                  <div className="mobile-ledger-ring" aria-hidden="true">
                    <svg viewBox="0 0 28 34" width="28" height="34" fill="none">
                      <ellipse cx="20" cy="17" rx="3.5" ry="9" fill="#ab9b7c" />
                      <ellipse cx="20" cy="17" rx="2.5" ry="8" fill="#110d09" />
                      <path d="M 1,17 C 7,7 15,8 20,17" stroke="rgba(0,0,0,0.55)" strokeWidth="5" filter="blur(1.5px)" transform="translate(1, 4)" />
                      <path d="M 0,17 C 6,5 15,6 20,17" stroke="url(#mRingMetal)" strokeWidth="3.5" strokeLinecap="round" />
                      <path d="M 1,15 C 6,6 14,7 19,16" stroke="url(#mRingHighlight)" strokeWidth="1.2" strokeLinecap="round" />
                      <ellipse cx="20" cy="17" rx="1.5" ry="4" fill="rgba(0,0,0,0.6)" />
                    </svg>
                  </div>
                  <div className="mobile-ledger-num">04 /</div>
                  <div className="mobile-ledger-details">
                    <h4 className="mobile-ledger-title">EQUITY</h4>
                    <span className="mobile-ledger-sub">SHARED OWNERSHIP.</span>
                    <p className="mobile-ledger-desc">Long-term involvement with an equity component.</p>
                  </div>
                  <div className="mobile-ledger-bullets">
                    <ul>
                      <li>• Equity Component</li>
                      <li>• Long-term Partnership</li>
                      <li>• Shared Ownership</li>
                    </ul>
                  </div>
                </div>

                {/* 05 / HYBRID */}
                <div className="mobile-ledger-row">
                  <div className="mobile-ledger-ring" aria-hidden="true">
                    <svg viewBox="0 0 28 34" width="28" height="34" fill="none">
                      <ellipse cx="20" cy="17" rx="3.5" ry="9" fill="#ab9b7c" />
                      <ellipse cx="20" cy="17" rx="2.5" ry="8" fill="#110d09" />
                      <path d="M 1,17 C 7,7 15,8 20,17" stroke="rgba(0,0,0,0.55)" strokeWidth="5" filter="blur(1.5px)" transform="translate(1, 4)" />
                      <path d="M 0,17 C 6,5 15,6 20,17" stroke="url(#mRingMetal)" strokeWidth="3.5" strokeLinecap="round" />
                      <path d="M 1,15 C 6,6 14,7 19,16" stroke="url(#mRingHighlight)" strokeWidth="1.2" strokeLinecap="round" />
                      <ellipse cx="20" cy="17" rx="1.5" ry="4" fill="rgba(0,0,0,0.6)" />
                    </svg>
                  </div>
                  <div className="mobile-ledger-num">05 /</div>
                  <div className="mobile-ledger-details">
                    <h4 className="mobile-ledger-title">HYBRID</h4>
                    <span className="mobile-ledger-sub">BUILT AROUND THE MANDATE.</span>
                    <p className="mobile-ledger-desc">A combination of structures configured for the engagement.</p>
                  </div>
                  <div className="mobile-ledger-bullets">
                    <ul>
                      <li>• Multiple Structures</li>
                      <li>• Customised to Fit</li>
                      <li>• Flexible Terms</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="mobile-ledger-footer">
                <span className="mobile-ledger-ftr-left">BEDROCK STANDARD</span>
                <span className="mobile-ledger-ftr-right">PAGE 02</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
          <div className="structure-ledger-section" id="our-outcomes">
            <PovTitleOverlay style={{ top: '15vh', left: '10vw' }} fadeOutStart={-3000} fadeOutEnd={-1500}>
              <div className="mandate-header-row" style={{ width: '80vw' }}>
                <div className="mandate-number">
                  02
                  <div className="mandate-number-dot"></div>
                </div>
                <div className="mandate-eyebrow">The Structure</div>
                <h2 className="mandate-title commercial-title">
                  Commercial Structures<span className="mandate-title-dot">.</span>
                </h2>
                <div className="structure-intro">
                  <p>The mandate determines the structure.</p>
                  <p>Different mandates require different commercial arrangements.</p>
                  <p>The commercial structure determines how the work is paid for.</p>
                  <p className="structure-highlight">Clear terms. Aligned intent. Built to last.</p>
                </div>
              </div>
            </PovTitleOverlay>

            {/* The Binder — Advanced SVG */}
            <div className="ledger-binder-container">
              {/* Global SVG Defs for the entire binder */}
              <svg width="0" height="0" style={{ position: 'absolute' }}>
                <defs>
                  {/* Paper texture filter using feTurbulence */}
                  <filter id="paperTexture" x="0%" y="0%" width="100%" height="100%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="5" seed="2" stitchTiles="stitch" result="noise" />
                    <feDiffuseLighting in="noise" lightingColor="#e8dcc8" surfaceScale="2" result="diffLight">
                      <feDistantLight azimuth="225" elevation="50" />
                    </feDiffuseLighting>
                    <feComposite in="SourceGraphic" in2="diffLight" operator="arithmetic" k1="1" k2="0.3" k3="0.1" k4="0" />
                  </filter>

                  {/* Paper grain overlay */}
                  <filter id="paperGrain" x="0%" y="0%" width="100%" height="100%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.65 0.65" numOctaves="4" seed="15" stitchTiles="stitch" result="grain" />
                    <feColorMatrix type="saturate" values="0" in="grain" result="grainBW" />
                    <feComponentTransfer in="grainBW" result="grainFaded">
                      <feFuncA type="linear" slope="0.08" />
                    </feComponentTransfer>
                    <feMerge>
                      <feMergeNode in="SourceGraphic" />
                      <feMergeNode in="grainFaded" />
                    </feMerge>
                  </filter>

                  {/* Highly Detailed Leather texture filter */}
                  <filter id="leatherTexture" x="-5%" y="-5%" width="110%" height="110%">
                    {/* Primary tight grain structure */}
                    <feTurbulence type="fractalNoise" baseFrequency="0.4 0.25" numOctaves="8" seed="7" stitchTiles="stitch" result="grainNoise" />
                    {/* Secondary larger wrinkles/folds */}
                    <feTurbulence type="fractalNoise" baseFrequency="0.03 0.05" numOctaves="4" seed="12" result="wrinkleNoise" />
                    {/* Combine grain and wrinkles */}
                    <feComposite in="grainNoise" in2="wrinkleNoise" operator="arithmetic" k1="0.5" k2="0.7" k3="0.3" k4="0" result="leatherNoise" />
                    
                    {/* Deep diffuse lighting for the bumps */}
                    <feDiffuseLighting in="leatherNoise" lightingColor="#4c331d" surfaceScale="6" result="leatherLight">
                      <feDistantLight azimuth="315" elevation="30" />
                    </feDiffuseLighting>
                    
                    {/* Specular lighting for the leather sheen/oil */}
                    <feSpecularLighting in="leatherNoise" surfaceScale="2" specularConstant="0.4" specularExponent="15" lightingColor="#755a40" result="specularLight">
                      <feDistantLight azimuth="315" elevation="45" />
                    </feSpecularLighting>
                    
                    {/* Combine diffuse, specular, and the base graphic */}
                    <feComposite in="leatherLight" in2="specularLight" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="litLeather" />
                    <feComposite in="SourceGraphic" in2="litLeather" operator="arithmetic" k1="1.4" k2="0.4" k3="0" k4="-0.15" />
                  </filter>

                  {/* Ring metal gradient */}
                  <linearGradient id="ringMetalGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4a4a4a" />
                    <stop offset="15%" stopColor="#8a8a8a" />
                    <stop offset="30%" stopColor="#d4d4d4" />
                    <stop offset="45%" stopColor="#f5f5f5" />
                    <stop offset="55%" stopColor="#e0e0e0" />
                    <stop offset="70%" stopColor="#a0a0a0" />
                    <stop offset="85%" stopColor="#6a6a6a" />
                    <stop offset="100%" stopColor="#2a2a2a" />
                  </linearGradient>

                  {/* Ring arc gradient for the curved parts */}
                  <radialGradient id="ringArcGrad" cx="0.5" cy="0.3" r="0.6">
                    <stop offset="0%" stopColor="#e8e8e8" />
                    <stop offset="40%" stopColor="#c0c0c0" />
                    <stop offset="70%" stopColor="#808080" />
                    <stop offset="100%" stopColor="#3a3a3a" />
                  </radialGradient>

                  {/* Brass gradient for hardware */}
                  <linearGradient id="brassGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#5c4a3d" />
                    <stop offset="25%" stopColor="#8c7558" />
                    <stop offset="50%" stopColor="#b39d7c" />
                    <stop offset="75%" stopColor="#7a6345" />
                    <stop offset="100%" stopColor="#2e2318" />
                  </linearGradient>

                  {/* Ring specular highlight */}
                  <linearGradient id="ringSpecular" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="white" stopOpacity="0" />
                    <stop offset="35%" stopColor="white" stopOpacity="0.7" />
                    <stop offset="50%" stopColor="white" stopOpacity="0.9" />
                    <stop offset="65%" stopColor="white" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="white" stopOpacity="0" />
                  </linearGradient>

                  {/* Ring shadow filter */}
                  <filter id="ringShadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#000" floodOpacity="0.6" />
                  </filter>

                  {/* Leather cover gradient */}
                  <linearGradient id="leatherCoverGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#46321f" />
                    <stop offset="25%" stopColor="#3b2818" />
                    <stop offset="50%" stopColor="#2f1f12" />
                    <stop offset="75%" stopColor="#3b2818" />
                    <stop offset="100%" stopColor="#231308" />
                  </linearGradient>

                  {/* Cover edge highlight */}
                  <linearGradient id="coverEdgeHighlight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#5e422a" stopOpacity="1" />
                    <stop offset="5%" stopColor="#46321f" stopOpacity="1" />
                    <stop offset="95%" stopColor="#1a0e06" stopOpacity="1" />
                    <stop offset="100%" stopColor="#0d0703" stopOpacity="1" />
                  </linearGradient>

                  {/* Page edge shadow (spine fold) */}
                  <linearGradient id="pageFoldShadowLeft" x1="1" y1="0" x2="0" y2="0">
                    <stop offset="0%" stopColor="rgba(0,0,0,0.35)" />
                    <stop offset="50%" stopColor="rgba(0,0,0,0.08)" />
                    <stop offset="100%" stopColor="rgba(0,0,0,0)" />
                  </linearGradient>

                  <linearGradient id="pageFoldShadowRight" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="rgba(0,0,0,0.35)" />
                    <stop offset="50%" stopColor="rgba(0,0,0,0.08)" />
                    <stop offset="100%" stopColor="rgba(0,0,0,0)" />
                  </linearGradient>

                  {/* Cover fold shadows (sloping into the spine) */}
                  <linearGradient id="leftFoldShadow" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="70%" stopColor="rgba(0,0,0,0)" />
                    <stop offset="95%" stopColor="rgba(0,0,0,0.3)" />
                    <stop offset="100%" stopColor="rgba(0,0,0,0.7)" />
                  </linearGradient>

                  <linearGradient id="rightFoldShadow" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="rgba(0,0,0,0.7)" />
                    <stop offset="5%" stopColor="rgba(0,0,0,0.3)" />
                    <stop offset="30%" stopColor="rgba(0,0,0,0)" />
                  </linearGradient>

                  {/* Spine center gradient */}
                  <linearGradient id="spineGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="rgba(0,0,0,0)" />
                    <stop offset="20%" stopColor="rgba(0,0,0,0.6)" />
                    <stop offset="45%" stopColor="rgba(0,0,0,0.85)" />
                    <stop offset="50%" stopColor="rgba(0,0,0,0.9)" />
                    <stop offset="55%" stopColor="rgba(0,0,0,0.85)" />
                    <stop offset="80%" stopColor="rgba(0,0,0,0.6)" />
                    <stop offset="100%" stopColor="rgba(0,0,0,0)" />
                  </linearGradient>
                  
                  {/* ... other defs continue below ... */}

                  {/* Stitching pattern */}
                  <pattern id="stitchPattern" x="0" y="0" width="1" height="16" patternUnits="userSpaceOnUse">
                    <line x1="0.5" y1="0" x2="0.5" y2="6" stroke="#5a4030" strokeWidth="0.8" strokeDasharray="4 3" />
                  </pattern>

                  {/* Page light gradient for lamplight from top-center */}
                  <radialGradient id="lampLightLeft" cx="1" cy="0" r="1.2">
                    <stop offset="0%" stopColor="rgba(255, 235, 190, 0.45)" />
                    <stop offset="60%" stopColor="rgba(255, 215, 160, 0.1)" />
                    <stop offset="100%" stopColor="rgba(0, 0, 0, 0.25)" />
                  </radialGradient>

                  <radialGradient id="lampLightRight" cx="0" cy="0" r="1.2">
                    <stop offset="0%" stopColor="rgba(255, 235, 190, 0.45)" />
                    <stop offset="60%" stopColor="rgba(255, 215, 160, 0.1)" />
                    <stop offset="100%" stopColor="rgba(0, 0, 0, 0.25)" />
                  </radialGradient>

                  {/* Paper texture filter */}
                  <filter id="paperTexture" x="0" y="0" width="100%" height="100%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" result="noise" />
                    <feColorMatrix type="matrix" values="1 0 0 0 0  0 0.95 0 0 0  0 0.85 0 0 0  0 0 0 0.2 0" in="noise" result="coloredNoise" />
                    <feBlend in="SourceGraphic" in2="coloredNoise" mode="multiply" />
                  </filter>

                  {/* Emboss logo filter */}
                  <filter id="embossFilter" x="-10%" y="-10%" width="120%" height="120%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="3" seed="8" result="embossNoise" />
                    <feDisplacementMap in="SourceGraphic" in2="embossNoise" scale="1" xChannelSelector="R" yChannelSelector="G" result="displaced" />
                    <feGaussianBlur in="displaced" stdDeviation="0.3" result="blurred" />
                    <feSpecularLighting in="blurred" surfaceScale="2" specularConstant="0.6" specularExponent="20" result="specLight">
                      <feDistantLight azimuth="225" elevation="30" />
                    </feSpecularLighting>
                    <feComposite in="specLight" in2="SourceAlpha" operator="in" result="litAlpha" />
                    <feMerge>
                      <feMergeNode in="SourceGraphic" />
                      <feMergeNode in="litAlpha" />
                    </feMerge>
                  </filter>

                  {/* Tab paper gradient */}
                  <linearGradient id="tabGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#dacba6" />
                    <stop offset="60%" stopColor="#d4c49e" />
                    <stop offset="100%" stopColor="#c8b890" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="ledger-binder">
                {/* SVG Leather Cover Background */}
                <svg className="ledger-cover-svg" viewBox="-40 0 1280 700" preserveAspectRatio="none" aria-hidden="true">
                  {/* Base leather */}
                  <rect x="0" y="0" width="1200" height="700" fill="url(#leatherCoverGrad)" rx="12" />
                  {/* Leather texture overlay */}
                  <rect x="0" y="0" width="1200" height="700" fill="#3b2818" filter="url(#leatherTexture)" opacity="0.7" rx="12" />
                  {/* Inner shadow for depth */}
                  <rect x="3" y="3" width="1194" height="694" rx="10" fill="none" stroke="rgba(0,0,0,0.6)" strokeWidth="6" />
                  {/* Top edge highlight */}
                  <rect x="8" y="4" width="1184" height="2" rx="1" fill="rgba(255,255,255,0.12)" />
                  {/* Left edge highlight */}
                  <rect x="4" y="8" width="2" height="684" rx="1" fill="rgba(255,255,255,0.08)" />
                  {/* Bottom edge shadow */}
                  <rect x="8" y="692" width="1184" height="3" rx="1" fill="rgba(0,0,0,0.4)" />
                  {/* Right edge shadow */}
                  <rect x="1192" y="8" width="3" height="684" rx="1" fill="rgba(0,0,0,0.3)" />

                  {/* Stitching on left cover */}
                  <rect x="30" y="20" width="1" height="660" fill="url(#stitchPattern)" opacity="0.4" />
                  <rect x="32" y="23" width="1" height="654" fill="url(#stitchPattern)" opacity="0.2" />

                  {/* Stitching on right cover */}
                  <rect x="1168" y="20" width="1" height="660" fill="url(#stitchPattern)" opacity="0.4" />
                  <rect x="1170" y="23" width="1" height="654" fill="url(#stitchPattern)" opacity="0.2" />

                  {/* Bedrock Standard text (moved above logo to match reference) */}
                  <g transform="translate(5, 340)" filter="url(#embossFilter)" opacity="0.2">
                    <text x="55" y="0" textAnchor="middle" fontFamily="sans-serif" fontSize="7" letterSpacing="3" fill="#5a4530">BEDROCK</text>
                    <text x="55" y="12" textAnchor="middle" fontFamily="sans-serif" fontSize="5" letterSpacing="4" fill="#5a4530">STANDARD</text>
                  </g>

                  {/* Embossed logo area on left cover — circle with B */}
                  <g transform="translate(25, 410)" filter="url(#embossFilter)" opacity="0.25">
                    <circle cx="35" cy="35" r="32" fill="none" stroke="#5a4530" strokeWidth="1.5" />
                    <circle cx="35" cy="35" r="27" fill="none" stroke="#5a4530" strokeWidth="0.8" />
                    <text x="35" y="44" textAnchor="middle" fontFamily="serif" fontSize="28" fontWeight="400" fill="#5a4530">B</text>
                  </g>

                  {/* Cover slopes (folding into the spine) */}
                  <rect x="0" y="0" width="545" height="700" fill="url(#leftFoldShadow)" />
                  <rect x="655" y="0" width="545" height="700" fill="url(#rightFoldShadow)" />

                  {/* Spine center shadow strip */}
                  <rect x="555" y="0" width="90" height="700" fill="url(#spineGrad)" />
                  
                  {/* Left Hinge Crease */}
                  <g opacity="0.8">
                    <rect x="541" y="2" width="6" height="696" fill="rgba(0,0,0,0.6)" filter="blur(2px)" />
                    <rect x="544" y="0" width="2" height="700" fill="rgba(0,0,0,0.9)" />
                    <rect x="546" y="0" width="1" height="700" fill="rgba(255,255,255,0.2)" />
                  </g>

                  {/* Right Hinge Crease */}
                  <g opacity="0.8">
                    <rect x="653" y="2" width="6" height="696" fill="rgba(0,0,0,0.6)" filter="blur(2px)" />
                    <rect x="654" y="0" width="2" height="700" fill="rgba(0,0,0,0.9)" />
                    <rect x="653" y="0" width="1" height="700" fill="rgba(255,255,255,0.2)" />
                  </g>

                  {/* BRASS HARDWARE */}
                  
                  <defs>
                    <g id="corner-guard">
                      <path d="M 0,0 L 70,0 L 65,18 L 18,18 L 18,65 L 0,70 Z" fill="url(#brassGrad)" filter="url(#ringShadow)" />
                      <path d="M 3,3 L 64,3 L 59,15 L 15,15 L 15,59 L 3,64 Z" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
                      <path d="M 1,1 L 68,1 L 63,17 L 17,17 L 17,63 L 1,68 Z" fill="none" stroke="rgba(0,0,0,0.5)" strokeWidth="1" />
                      <circle cx="12" cy="12" r="4" fill="#150d06" />
                      <circle cx="12" cy="12" r="2" fill="url(#brassGrad)" />
                      <circle cx="48" cy="9" r="3.5" fill="#150d06" />
                      <circle cx="48" cy="9" r="1.5" fill="url(#brassGrad)" />
                      <circle cx="9" cy="48" r="3.5" fill="#150d06" />
                      <circle cx="9" cy="48" r="1.5" fill="url(#brassGrad)" />
                    </g>

                    <g id="side-latch">
                      {/* Base plate on the leather */}
                      <path d="M 0,-45 L 30,-45 L 30,45 L 0,45 Z" fill="url(#brassGrad)" filter="url(#ringShadow)" />
                      {/* Extending plate over the edge */}
                      <path d="M 0,-30 L -30,-22 L -30,22 L 0,30 Z" fill="url(#brassGrad)" filter="url(#ringShadow)" />
                      
                      {/* Borders */}
                      <path d="M 27,-42 L 3,-42 L 3,-28 L -27,-20 L -27,20 L 3,28 L 3,42 L 27,42 Z" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                      <path d="M 29,-44 L 1,-44 L 1,-29 L -29,-21 L -29,21 L 1,29 L 1,44 L 29,44 Z" fill="none" stroke="rgba(0,0,0,0.5)" strokeWidth="1" />
                      
                      {/* Screws */}
                      <circle cx="15" cy="-28" r="4" fill="#150d06" />
                      <circle cx="15" cy="-28" r="2" fill="url(#brassGrad)" />
                      <circle cx="15" cy="28" r="4" fill="#150d06" />
                      <circle cx="15" cy="28" r="2" fill="url(#brassGrad)" />

                      {/* Main clasp mechanism / lock */}
                      <circle cx="-10" cy="0" r="12" fill="url(#brassGrad)" filter="url(#ringShadow)" />
                      <circle cx="-10" cy="0" r="9" fill="#1a110a" />
                      <circle cx="-10" cy="0" r="5" fill="url(#brassGrad)" />
                      <circle cx="-10" cy="0" r="2" fill="#000" />
                    </g>
                  </defs>

                  {/* Place the corner guards */}
                  <use href="#corner-guard" x="0" y="0" />
                  <use href="#corner-guard" x="0" y="0" transform="translate(0, 700) scale(1, -1)" />
                  <use href="#corner-guard" x="0" y="0" transform="translate(1200, 0) scale(-1, 1)" />
                  <use href="#corner-guard" x="0" y="0" transform="translate(1200, 700) scale(-1, -1)" />

                  {/* Place the latches */}
                  <use href="#side-latch" x="0" y="350" />
                  <use href="#side-latch" x="0" y="0" transform="translate(1200, 350) scale(-1, 1)" />

                </svg>

                {/* Left Page with SVG paper texture */}
                <div className="ledger-page ledger-page-left">
                  <svg className="ledger-page-texture" viewBox="0 0 500 600" preserveAspectRatio="none" aria-hidden="true">
                    <rect width="500" height="600" fill="#dacba6" filter="url(#paperTexture)" />
                    <rect width="500" height="600" fill="url(#lampLightLeft)" />
                    {/* Fold shadow on right edge */}
                    <rect x="460" y="0" width="40" height="600" fill="url(#pageFoldShadowLeft)" />
                    {/* Subtle top shadow */}
                    <rect x="0" y="0" width="500" height="3" fill="rgba(0,0,0,0.06)" />
                    {/* Page edge lines (stacked pages effect) */}
                    <line x1="0" y1="598" x2="500" y2="598" stroke="rgba(0,0,0,0.06)" strokeWidth="1" />
                    <line x1="0" y1="596" x2="500" y2="596" stroke="rgba(0,0,0,0.03)" strokeWidth="1" />
                  </svg>

                  <div className="ledger-page-content">
                    <div className="ledger-page-header">
                      <div className="ledger-header-left">
                        <span>STRUCTURE LEDGER</span>
                        <span>BOOK 02</span>
                      </div>
                      <div className="ledger-header-right">
                        <span>COMMERCIAL STRUCTURES</span>
                        <span>TERMS OF ENGAGEMENT</span>
                      </div>
                    </div>

                    <div className="ledger-page-body">
                      <h3 className="ledger-huge-title">
                        FIVE WAYS<br />TO STRUCTURE<span className="ledger-purple-dot">.</span>
                      </h3>
                      <p className="ledger-description">
                        Each structure is designed<br />
                        to reflect the nature of the mandate,<br />
                        the level of involvement,<br />
                        and the intent of the relationship.
                      </p>
                    </div>

                    <div className="ledger-page-footer">
                      <div className="ledger-footer-left">
                        <span>LEDGER REFERENCE</span>
                        <span>BDS / STR / 02 / 2026</span>
                      </div>
                      <div className="ledger-footer-right">
                        <span>PAGE 01</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* SVG Ring Binder — Multi-ring loose leaf mechanism */}
                <svg className="ledger-rings-svg" viewBox="0 0 60 600" preserveAspectRatio="none" aria-hidden="true">
                  
                  {/* 5 Loose-leaf Rings */}
                  {[80, 190, 300, 410, 520].map((cy, i) => (
                    <g key={i}>
                      {/* Left and Right Holes punched into the pages (with inner thickness rim) */}
                      <g>
                        <ellipse cx="7" cy={cy} rx="6" ry="14" fill="#a39274" />
                        <ellipse cx="8" cy={cy} rx="5" ry="13" fill="#0d0905" />
                      </g>
                      <g>
                        <ellipse cx="53" cy={cy} rx="6" ry="14" fill="#a39274" />
                        <ellipse cx="52" cy={cy} rx="5" ry="13" fill="#0d0905" />
                      </g>

                      {/* Shadows of the rings cast onto the pages */}
                      <path
                        d={`M 7,${cy} A 23,16 0 0,1 53,${cy}`}
                        fill="none"
                        stroke="rgba(0,0,0,0.6)"
                        strokeWidth="10"
                        filter="blur(4px)"
                        transform="translate(5, 14)"
                      />

                      {/* Left Half-Ring (arching from hole up to the center split) */}
                      <path
                        d={`M 7,${cy} A 23,16 0 0,1 29.5,${cy - 16}`}
                        fill="none"
                        stroke="url(#ringArcGrad)"
                        strokeWidth="7"
                        strokeLinecap="round"
                      />
                      
                      {/* Right Half-Ring (arching from hole up to the center split) */}
                      <path
                        d={`M 53,${cy} A 23,16 0 0,0 30.5,${cy - 16}`}
                        fill="none"
                        stroke="url(#ringArcGrad)"
                        strokeWidth="7"
                        strokeLinecap="round"
                      />

                      {/* Specular highlights on the rings */}
                      <path
                        d={`M 8,${cy-2} A 21,14 0 0,1 26,${cy - 14}`}
                        fill="none"
                        stroke="url(#ringSpecular)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        opacity="0.8"
                      />
                      <path
                        d={`M 52,${cy-2} A 21,14 0 0,0 34,${cy - 14}`}
                        fill="none"
                        stroke="url(#ringSpecular)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        opacity="0.8"
                      />
                      {/* Metal split joint (the zig-zag or gap in the middle of a loose-leaf ring) */}
                      <line x1="29.5" y1={cy - 17} x2="30.5" y2={cy - 15} stroke="#111" strokeWidth="1.5" />
                    </g>
                  ))}
                </svg>

                {/* Right Page with SVG paper texture */}
                <div className="ledger-page ledger-page-right">
                  <svg className="ledger-page-texture" viewBox="0 0 500 600" preserveAspectRatio="none" aria-hidden="true">
                    <rect width="500" height="600" fill="#dacba6" filter="url(#paperTexture)" />
                    <rect width="500" height="600" fill="url(#lampLightRight)" />
                    {/* Fold shadow on left edge */}
                    <rect x="0" y="0" width="40" height="600" fill="url(#pageFoldShadowRight)" />
                    {/* Page edge lines */}
                    <line x1="0" y1="598" x2="500" y2="598" stroke="rgba(0,0,0,0.06)" strokeWidth="1" />
                    <line x1="0" y1="596" x2="500" y2="596" stroke="rgba(0,0,0,0.03)" strokeWidth="1" />
                  </svg>

                  <div className="ledger-page-content">
                    <div className="ledger-page-header">
                      <div className="ledger-header-left">
                        <span>COMMERCIAL STRUCTURES</span>
                      </div>
                      <div className="ledger-header-right">
                        <span>PAYMENT MODELS</span>
                      </div>
                    </div>

                    <div className="ledger-page-list">

                      <div className="ledger-list-item">
                        <div className="ledger-item-number">01 /</div>
                        <div className="ledger-item-details">
                          <h4>FIXED FEE</h4>
                          <span className="ledger-item-sub">A DEFINED SCOPE.</span>
                          <p>One agreed fee for the defined work.</p>
                        </div>
                        <div className="ledger-item-bullets">
                          <ul>
                            <li>• Scope</li>
                            <li>• Deliverables</li>
                            <li>• Agreed Fee</li>
                          </ul>
                        </div>
                      </div>

                      <div className="ledger-list-item">
                        <div className="ledger-item-number">02 /</div>
                        <div className="ledger-item-details">
                          <h4>RETAINER</h4>
                          <span className="ledger-item-sub">ONGOING INVOLVEMENT.</span>
                          <p>A recurring fee for continued involvement.</p>
                        </div>
                        <div className="ledger-item-bullets">
                          <ul>
                            <li>• Ongoing Support</li>
                            <li>• Agreed Period</li>
                            <li>• Recurring Fee</li>
                          </ul>
                        </div>
                      </div>

                      <div className="ledger-list-item">
                        <div className="ledger-item-number">03 /</div>
                        <div className="ledger-item-details">
                          <h4>PERFORMANCE</h4>
                          <span className="ledger-item-sub">OUTCOME ALIGNED.</span>
                          <p>A variable component tied to agreed outcomes.</p>
                        </div>
                        <div className="ledger-item-bullets">
                          <ul>
                            <li>• Agreed Outcomes</li>
                            <li>• Performance Component</li>
                            <li>• Variable Fee</li>
                          </ul>
                        </div>
                      </div>

                      <div className="ledger-list-item">
                        <div className="ledger-item-number">04 /</div>
                        <div className="ledger-item-details">
                          <h4>EQUITY</h4>
                          <span className="ledger-item-sub">SHARED OWNERSHIP.</span>
                          <p>Long-term involvement with an equity component.</p>
                        </div>
                        <div className="ledger-item-bullets">
                          <ul>
                            <li>• Equity Component</li>
                            <li>• Long-term Partnership</li>
                            <li>• Shared Ownership</li>
                          </ul>
                        </div>
                      </div>

                      <div className="ledger-list-item">
                        <div className="ledger-item-number">05 /</div>
                        <div className="ledger-item-details">
                          <h4>HYBRID</h4>
                          <span className="ledger-item-sub">BUILT AROUND THE MANDATE.</span>
                          <p>A combination of structures configured for the engagement.</p>
                        </div>
                        <div className="ledger-item-bullets">
                          <ul>
                            <li>• Multiple Structures</li>
                            <li>• Customised to Fit</li>
                            <li>• Flexible Terms</li>
                          </ul>
                        </div>
                      </div>

                    </div>

                    <div className="ledger-page-footer">
                      <div className="ledger-footer-left">
                        <span>BEDROCK STANDARD</span>
                      </div>
                      <div className="ledger-footer-right">
                        <span>PAGE 02</span>
                      </div>
                    </div>
                  </div>

                  {/* SVG Tabs */}
                  <div className="ledger-tabs">
                    {['I', 'II', 'III', 'IV', 'V'].map((label, i) => (
                      <svg key={i} className={`ledger-tab-svg ${i === 0 ? 'active' : ''}`} viewBox="0 0 45 65" width="45" height="65">
                        <defs>
                          <linearGradient id={`tabShadow${i}`} x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="rgba(0,0,0,0.15)" />
                            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
                          </linearGradient>
                        </defs>
                        <rect x="0" y="0" width="45" height="65" rx="0" ry="0" fill="#dacba6" filter="url(#paperTexture)" />
                        <rect x="0" y="0" width="45" height="65" rx="0" ry="0" fill={`url(#tabShadow${i})`} />
                        {/* Tab rounded right edge */}
                        <path d="M 37,0 Q 45,0 45,8 L 45,57 Q 45,65 37,65 L 45,65 L 45,0 Z" fill="rgba(0,0,0,0.05)" />
                        {/* Right edge shadow */}
                        <line x1="44" y1="4" x2="44" y2="61" stroke="rgba(0,0,0,0.12)" strokeWidth="1" />
                        {/* Top highlight */}
                        <line x1="2" y1="1" x2="40" y2="1" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
                        <text x="20" y="38" textAnchor="middle" fontFamily="var(--font-display), serif" fontSize="13" fill="#555" fontWeight={i === 0 ? '700' : '400'}>{label}</text>
                      </svg>
                    ))}
                  </div>
                </div>

              </div>
            </div>

          </div>
  );
}

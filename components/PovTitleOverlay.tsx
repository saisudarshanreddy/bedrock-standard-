'use client';

import React, { useContext, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { PovContext } from './PovWorld';
import { MilestoneContext } from './PovMilestone';

export default function PovTitleOverlay({ 
  children,
  className = "pov-title-overlay",
  style = {},
  slideDirection,
  fadeOutStart = 0,
  fadeOutEnd = 300
}: { 
  children: React.ReactNode | ((opacity: number) => React.ReactNode);
  className?: string;
  style?: React.CSSProperties;
  slideDirection?: 'left' | 'right' | 'up' | 'down';
  fadeOutStart?: number;
  fadeOutEnd?: number;
}) {
  const { zPos, isMobile } = useContext(PovContext);
  const { z } = useContext(MilestoneContext);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (isMobile) {
    return (
      <div 
        className={`${className} mobile-override`}
        style={{ 
          position: 'relative',
          opacity: 1,
          visibility: 'visible',
          pointerEvents: 'auto',
          ...style,
          // override any hardcoded positional styling for mobile
          top: 'auto',
          left: 'auto',
          transform: 'none'
        }}
      >
        {typeof children === 'function' ? children(1) : children}
      </div>
    );
  }

  const screenZ = z + zPos;
  
  // The 3D content appears around screenZ = -6000 (VISIBLE_HORIZON).
  // We want the title to appear BEFORE the 3D content, e.g. starting at -8000.
  const FADE_START = -8000;
  const FADE_END = -6000;

  let opacity = 0;
  if (screenZ > FADE_START && screenZ <= FADE_END) {
    // Fade in from 0 to 1
    opacity = (screenZ - FADE_START) / (FADE_END - FADE_START);
  } else if (screenZ > FADE_END && screenZ <= fadeOutEnd) {
    // Stay visible until it starts going behind the camera (or reaches fadeOutStart)
    if (screenZ > fadeOutStart) {
      opacity = Math.max(0, 1 - ((screenZ - fadeOutStart) / (fadeOutEnd - fadeOutStart)));
    } else {
      opacity = 1;
    }
  }

  // Keep it in the DOM even when invisible to prevent expensive WebGL re-initializations (which caused sudden appearance/lag)
  if (!mounted) return null;
  const isVisible = opacity > 0;
  
  const target = document.getElementById('pov-2d-overlay');
  if (!target) return null;

  let transform = style.transform ? String(style.transform) : '';
  if (slideDirection) {
    const offset = (1 - opacity) * 100;
    if (slideDirection === 'left') transform += ` translateX(-${offset}%)`;
    if (slideDirection === 'right') transform += ` translateX(${offset}%)`;
    if (slideDirection === 'up') transform += ` translateY(-${offset}%)`;
    if (slideDirection === 'down') transform += ` translateY(${offset}%)`;
  }

  return createPortal(
    <div 
      className={className}
      style={{ 
        opacity, 
        visibility: isVisible ? 'visible' : 'hidden',
        position: 'absolute', 
        top: '12vh', 
        left: '10vw',
        pointerEvents: opacity > 0.5 ? 'auto' : 'none',
        ...style,
        ...(transform ? { transform: transform.trim() } : {})
      }}
    >
      {typeof children === 'function' ? children(opacity) : children}
    </div>,
    target
  );
}

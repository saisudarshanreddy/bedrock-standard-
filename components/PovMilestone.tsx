'use client';

import React, { useContext, createContext, useState, useEffect, useRef } from 'react';
import { PovContext } from './PovWorld';

export interface MilestoneContextValue {
  z: number;
  inFrustum?: boolean;
}

export const MilestoneContext = createContext<MilestoneContextValue>({ z: 0, inFrustum: true });

interface Props {
  children: React.ReactNode;
  x?: number;
  y?: number;
  z: number;
  fadeOutOffset?: number;
}

// Mobile Camera Frustum Culling Wrapper
function MobileFrustumMilestone({ children, z }: { children: React.ReactNode; z: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  // Default to true on initial render so content displays instantly on mount
  const [inFrustum, setInFrustum] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Mobile camera frustum with a 300px buffer to cull off-screen elements
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInFrustum(entry.isIntersecting);
      },
      {
        root: null,
        rootMargin: '300px 0px 300px 0px',
        threshold: 0,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // When culled outside the frustum, pause any nested video decoders to save GPU & battery
  useEffect(() => {
    if (!containerRef.current) return;
    const videoEl = containerRef.current.querySelector('video');
    if (!videoEl) return;
    if (inFrustum) {
      videoEl.play().catch(() => {});
    } else {
      videoEl.pause();
    }
  }, [inFrustum]);

  return (
    <div
      ref={containerRef}
      className={`pov-milestone-mobile ${inFrustum ? 'in-frustum' : 'culled-from-frustum'}`}
      style={{
        position: 'relative',
        width: '100%',
        visibility: inFrustum ? 'visible' : 'hidden',
        pointerEvents: inFrustum ? 'auto' : 'none',
      }}
    >
      <MilestoneContext.Provider value={{ z, inFrustum }}>
        {children}
      </MilestoneContext.Provider>
    </div>
  );
}

// How far away elements appear
const VISIBLE_HORIZON = 6000; 
// The distance over which elements fade in from the horizon
const FADE_DISTANCE = 2000; 

export default function PovMilestone({ children, x = 0, y = 0, z, fadeOutOffset = 0 }: Props) {
  const { zPos, isMobile } = useContext(PovContext);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // screenZ is the position of the milestone relative to the screen.
  // When screenZ = 0, the milestone is exactly at the screen plane.
  // When screenZ < 0, it is far away (into the screen).
  // When screenZ > 0, it has passed behind the camera.
  const screenZ = z + zPos;

  // It is within the visible range if it's closer than the horizon and hasn't gone too far behind us.
  const isVisible = screenZ > -VISIBLE_HORIZON && screenZ < (fadeOutOffset + 2000);
  
  // When culled outside the visible horizon on desktop, pause any nested video decoders
  useEffect(() => {
    if (isMobile || !containerRef.current) return;
    const videoEl = containerRef.current.querySelector('video');
    if (!videoEl) return;
    if (isVisible) {
      videoEl.play().catch(() => {});
    } else {
      videoEl.pause();
    }
  }, [isMobile, isVisible]);

  if (isMobile) {
    return <MobileFrustumMilestone z={z}>{children}</MobileFrustumMilestone>;
  }

  // Calculate opacity for a smooth fade-in effect at the horizon
  let opacity = 1;
  const fadeStart = -VISIBLE_HORIZON + FADE_DISTANCE;
  
  if (screenZ < fadeStart) {
    opacity = Math.max(0, 1 - (fadeStart - screenZ) / FADE_DISTANCE);
  } else if (screenZ > fadeOutOffset) {
    // Fade out very quickly as it passes behind camera (prevents massive zoom-in)
    opacity = Math.max(0, 1 - ((screenZ - fadeOutOffset) / 300));
  }

  return (
    <div 
      ref={containerRef}
      className="pov-milestone" 
      style={{ 
        transform: `translate3d(${x}px, ${y}px, ${z}px)`,
        transformStyle: 'preserve-3d',
        opacity,
        // Instead of unmounting (which resets WebGL contexts), we use visibility to skip painting
        visibility: isVisible ? 'visible' : 'hidden',
        pointerEvents: isVisible && opacity > 0.5 ? 'auto' : 'none',
        position: 'absolute'
      }}
    >
      <MilestoneContext.Provider value={{ z, inFrustum: isVisible }}>
        {children}
      </MilestoneContext.Provider>
    </div>
  );
}

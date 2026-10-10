'use client';

import React, { useEffect, useState, createContext } from 'react';
import TimelineR3FPath from './TimelineR3FPath';
import TimelineFloorPath from './TimelineFloorPath';

// Context to share camera position with milestones for optimization
export const PovContext = createContext({ zPos: 0, isMobile: false });

// Total scrollable height of the page in pixels
const TOTAL_SCROLL_HEIGHT = 90000; 
// Total depth of the scene. The camera will traverse this distance.
const CAMERA_SPEED = 128000; 

export default function PovWorld({ children }: { children: React.ReactNode }) {
  const [scrollY, setScrollY] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detect mobile viewport
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initial call
    handleScroll();
    
    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  if (isMobile) {
    return (
      <PovContext.Provider value={{ zPos: 0, isMobile: true }}>
        <div className="pov-mobile-container" style={{ display: 'flex', flexDirection: 'column', width: '100%', overflowX: 'hidden' }}>
          {children}
        </div>
      </PovContext.Provider>
    );
  }

  // Calculate Z position based on scroll.
  const maxScroll = typeof window !== 'undefined' 
    ? Math.max(1, TOTAL_SCROLL_HEIGHT - window.innerHeight)
    : TOTAL_SCROLL_HEIGHT;
    
  const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
  
  // The camera moves FORWARD in Z (positive translateZ) to pass elements which are placed at negative Z.
  const zPos = progress * CAMERA_SPEED;

  return (
    <PovContext.Provider value={{ zPos, isMobile: false }}>
      {/* Dummy scrollable area to force the browser to have a native vertical scrollbar */}
      <div style={{ height: `${TOTAL_SCROLL_HEIGHT}px`, width: '100%', pointerEvents: 'none' }} />

      {/* Fixed Viewport for 3D Scene */}
      <div className="pov-viewport">
        {/* R3F WebGL Canvas for the glowing map route */}
        <TimelineR3FPath zPos={zPos} />

        {/* SVG segments draw progressively between the capability card nodes */}
        <TimelineFloorPath />

        {/* DOM-based 3D Camera */}
        <div 
          className="pov-camera" 
          style={{ transform: `translate3d(0, 0, ${zPos}px)` }}
        >
          {children}
        </div>
      </div>
    </PovContext.Provider>
  );
}

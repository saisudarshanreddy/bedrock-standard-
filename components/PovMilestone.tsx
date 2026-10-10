'use client';

import React, { useContext, createContext } from 'react';
import { PovContext } from './PovWorld';

export const MilestoneContext = createContext({ z: 0 });

interface Props {
  children: React.ReactNode;
  x?: number;
  y?: number;
  z: number;
  fadeOutOffset?: number;
}

// How far away elements appear
const VISIBLE_HORIZON = 6000; 
// The distance over which elements fade in from the horizon
const FADE_DISTANCE = 2000; 

export default function PovMilestone({ children, x = 0, y = 0, z, fadeOutOffset = 0 }: Props) {
  const { zPos, isMobile } = useContext(PovContext);
  
  if (isMobile) {
    // Standard block stacking for mobile
    return (
      <div className="pov-milestone-mobile" style={{ position: 'relative', width: '100%' }}>
        <MilestoneContext.Provider value={{ z }}>
          {children}
        </MilestoneContext.Provider>
      </div>
    );
  }

  // screenZ is the position of the milestone relative to the screen.
  // When screenZ = 0, the milestone is exactly at the screen plane.
  // When screenZ < 0, it is far away (into the screen).
  // When screenZ > 0, it has passed behind the camera.
  const screenZ = z + zPos;

  // It is within the visible range if it's closer than the horizon and hasn't gone too far behind us.
  const isVisible = screenZ > -VISIBLE_HORIZON && screenZ < (fadeOutOffset + 2000);
  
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
      <MilestoneContext.Provider value={{ z }}>
        {children}
      </MilestoneContext.Provider>
    </div>
  );
}

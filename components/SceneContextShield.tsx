'use client';

import React from 'react';
import { PovContext } from './PovWorld';
import { MilestoneContext } from './PovMilestone';

const STATIC_POV = { zPos: 0, isMobile: false };
const STATIC_MILESTONE = { z: 0, inFrustum: true };

/**
 * R3F's <Canvas> bridges every parent React context into its scene, so the scroll-driven
 * PovContext / MilestoneContext updates re-render the Canvas on every scroll frame (even
 * through React.memo), which reconfigures the root and forces a full redraw.
 * Nothing inside the 3D scenes reads these contexts, so wrap their Canvas in constant
 * providers to stop scroll updates at the scene boundary.
 */
export default function SceneContextShield({ children }: { children: React.ReactNode }) {
  return (
    <PovContext.Provider value={STATIC_POV}>
      <MilestoneContext.Provider value={STATIC_MILESTONE}>
        {children}
      </MilestoneContext.Provider>
    </PovContext.Provider>
  );
}

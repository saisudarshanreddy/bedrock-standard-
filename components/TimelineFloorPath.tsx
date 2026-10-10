'use client';

import React, { useContext } from 'react';
import { PovContext } from './PovWorld';
import { motion } from 'framer-motion';

import PovMilestone from './PovMilestone';

interface PathSegmentProps {
  startZ: number;
  endZ: number;
  startX: number;
  endX: number;
}

export function PathSegment({ startZ, endZ, startX, endX }: PathSegmentProps) {
  const { zPos } = useContext(PovContext);
  
  const width = Math.abs(endX - startX);
  const height = Math.abs(endZ - startZ); // positive distance
  
  const absStartZ = -startZ;
  
  // Progress based on camera horizon
  const progress = Math.max(0, Math.min(1, ((zPos + 6000) - absStartZ) / height));
  
  const isLeftToRight = startX < endX;
  const left = Math.min(startX, endX);

  const x1 = isLeftToRight ? 0 : width;
  const y1 = 0;
  const x2 = isLeftToRight ? width : 0;
  const y2 = height;

  // Bezier curve control points to make a smooth S-curve
  const cp1x = x1;
  const cp1y = height * 0.5;
  const cp2x = x2;
  const cp2y = height * 0.5;

  const d = `M ${x1} ${y1} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x2} ${y2}`;

  return (
    <div style={{
      position: 'absolute',
      left: `${left}px`,
      top: 0,
      width: `${width}px`,
      height: `${height}px`,
      transformOrigin: 'top center',
      transform: 'rotateX(90deg)', // Lay flat on the floor pointing INTO the screen (-Z)
      pointerEvents: 'none',
    }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} style={{ display: 'block', overflow: 'visible' }}>
        {/* Faint curved track */}
        <path 
          d={d}
          fill="none"
          stroke="rgba(97, 79, 217, 0.15)" 
          strokeWidth="12" 
        />
        {/* Active thick curved line */}
        <motion.path 
          d={d}
          fill="none"
          stroke="#9d8df2" 
          strokeWidth="12" 
          pathLength="100"
          strokeDasharray="100"
          animate={{ strokeDashoffset: 100 * (1 - progress) }}
          transition={{ type: 'spring', stiffness: 50, damping: 15 }}
          style={{ 
            filter: 'drop-shadow(0 0 16px rgba(157, 141, 242, 1))'
          }}
        />
      </svg>
    </div>
  );
}

export default function TimelineFloorPath() {
  // We draw 5 segments connecting the 6 cards.
  // The cards are at Z = -20000, -30000, -40000, -50000, -60000, -70000
  // Spines alternate between X = -170 and X = 170.
  
  const segments = [
    { startZ: -20000, endZ: -30000, startX: -320, endX: 320 },
    { startZ: -30000, endZ: -40000, startX: 320, endX: -320 },
    { startZ: -40000, endZ: -50000, startX: -320, endX: 320 },
    { startZ: -50000, endZ: -60000, startX: 320, endX: -320 },
    { startZ: -60000, endZ: -70000, startX: -320, endX: 320 },
  ];

  return (
    <>
      {segments.map((seg, i) => (
        // We wrap each segment in its own milestone positioned at the start of the segment.
        // We set Y=500 so it aligns perfectly with the center dot of the larger 400px cards!
        // We DO NOT apply rotateX(15deg) to the path! It must lie completely flat on the global XZ plane 
        // to correctly hit the dot of the next card 10,000 units away.
        <PovMilestone key={i} z={seg.startZ} x={0} y={300} fadeOutOffset={10000}>
          <PathSegment {...seg} />
        </PovMilestone>
      ))}
    </>
  );
}

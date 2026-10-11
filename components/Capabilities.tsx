'use client';

import React, { useContext } from 'react';
import { PovContext } from './PovWorld';
import LavenderTimeline from './LavenderTimeline';

export const phases = [
  {
    number: '01',
    title: 'DIAGNOSIS',
    tagline: 'Understand what exists.',
    description: 'We examine the business, market, customer, competition and performance to establish what is true before decisions are made.',
    side: 'left' as const,
  },
  {
    number: '02',
    title: 'VISUALIZATION',
    tagline: 'See what could exist.',
    description: 'We shape the strategic direction, positioning, opportunity and path forward — giving ambition a defined form.',
    side: 'right' as const,
  },
  {
    number: '03',
    title: 'BUILD',
    tagline: 'Give it form.',
    description: 'We establish the brand, infrastructure, technology and operating foundations required to turn direction into a functioning business.',
    side: 'left' as const,
  },
  {
    number: '04',
    title: 'MOMENTUM',
    tagline: 'Move it forward.',
    description: 'We put the business into motion through growth, marketing, sales, content and systems that create measurable forward movement.',
    side: 'right' as const,
  },
  {
    number: '05',
    title: 'PRECISION',
    tagline: 'Raise the measure.',
    description: 'We refine performance, processes, systems and experiences — removing friction and bringing every important component closer to its potential.',
    side: 'left' as const,
  },
  {
    number: '06',
    title: 'LEGACY',
    tagline: 'Build what remains.',
    description: 'We prepare the business for expansion, continuity and long-term value — creating something designed to outlast the moment.',
    side: 'right' as const,
  },
];



export default function CapabilityCard({ index }: { index: number }) {
  const { isMobile } = useContext(PovContext);

  // Phone version: render unified LavenderTimeline once at index 0
  if (isMobile) {
    if (index === 0) {
      return <LavenderTimeline />;
    }
    return null;
  }

  const phase = phases[index];
  const isLeft = phase.side === 'left';

  return (
    <div className={`capability-timeline-card ${isLeft ? 'card-left' : 'card-right'}`}>
      <div className="timeline-spine">
        <div className="spine-node">
          <div className="spine-node-core" />
          <div className="spine-node-ring" />
        </div>
      </div>
      <div className={`timeline-phase-card ${isLeft ? 'phase-left' : 'phase-right'}`}>
        <div className="phase-body">
          <div className="phase-slash-number">{phase.number} /</div>
          <h3 className="phase-title">{phase.title}</h3>
          <p className="phase-tagline">{phase.tagline}</p>
          <div className="phase-divider" />
          <p className="phase-desc">{phase.description}</p>
        </div>
        <div className="phase-connector" />
      </div>
    </div>
  );
}
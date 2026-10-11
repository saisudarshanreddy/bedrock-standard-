'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const timelineData = [
  {
    step: '01',
    tag: 'Diagnostic',
    title: 'Audit & Forensics',
    description: 'We diagnose the exact bottlenecks holding back your revenue — unravelling unit economics, ad waste, conversion leakages, and team friction before building anything.',
  },
  {
    step: '02',
    tag: 'Engineering',
    title: 'Build & Deploy',
    description: 'We engineer custom, blazing-fast websites and digital products built specifically around customer acquisition, sub-second loads, and verified tracking.',
  },
  {
    step: '03',
    tag: '1x ROAS',
    title: 'Market & Track',
    description: 'Full-funnel Google Search, Shopping, and Meta campaigns managed on clean, verified conversion tracking so every dollar reported is trustworthy.',
  },
  {
    step: '04',
    tag: 'Zero Waste',
    title: 'Automate Operations',
    description: 'Intelligent workflows, automated lead routing, and self-correcting AI that eliminate repetitive manual work, saving your team hundreds of hours each month.',
  },
];

export default function LavenderTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll progress within the specific timeline container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  // Smooth the scroll animation across devices (60fps to 120fps) without micro-judder
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 60,
    restDelta: 0.001,
  });

  // Map the 0-1 scroll progress to a 0%-100% height/position value
  const lineProgress = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  return (
    <section className="lavender-timeline-section" id="our-outcomes">
      {/* Header */}
      <div className="lavender-timeline-header">
        <div className="lavender-timeline-eyebrow">PROCESS & EXECUTION</div>
        <h2 className="lavender-timeline-title">
          The Growth Path<span className="lavender-title-dot">.</span>
        </h2>
        <p className="lavender-timeline-subhead">
          How we systematically close the gaps between strategy, creative execution, and technical infrastructure.
        </p>
      </div>

      {/* Timeline Container */}
      <div ref={containerRef} className="lavender-timeline-container">
        {/* 1. Background Dashed Line */}
        <div className="lavender-dashed-line" />

        {/* 2. Active Gradient Line (Lavender) */}
        <motion.div
          style={{ height: lineProgress }}
          className="lavender-active-line"
        />

        {/* 3. Moving Glowing Indicator */}
        <motion.div
          style={{ top: lineProgress }}
          className="lavender-indicator-wrap"
        >
          {/* Outer ring */}
          <div className="lavender-indicator-ring">
            {/* Inner glowing dot */}
            <div className="lavender-indicator-dot" />
          </div>
        </motion.div>

        {/* 4. Timeline Cards */}
        <div className="lavender-cards-list">
          {timelineData.map((item, index) => (
            <TimelineCard key={item.step} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Individual Card Component with scroll-into-view fade
function TimelineCard({ item, index }: { item: typeof timelineData[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0.25, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.4, margin: '-60px' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="lavender-card"
    >
      <div className="lavender-card-top">
        <span className="lavender-card-step">{item.step}</span>
        <h3 className="lavender-card-title">{item.title}</h3>
        <span className="lavender-card-tag">{item.tag}</span>
      </div>
      <p className="lavender-card-desc">
        {item.description}
      </p>
    </motion.div>
  );
}

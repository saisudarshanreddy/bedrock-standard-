'use client';

import React, { useEffect, useRef, useState, useMemo, useContext } from 'react';
import PovTitleOverlay from './PovTitleOverlay';
import { PovContext } from './PovWorld';

interface Slot {
  side: 'left' | 'right';
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  rotY: number;
  rotZ: number;
}

interface WorkItem {
  id: string;
  client: string;
  category: string;
  tone: 'dark' | 'light';
  image?: string;
  video?: boolean;
  description?: string;
}

const FOOD_SLOTS: Slot[] = [
  // Smaller upper planes sit closer to the centre of the path.
  { side: 'left', x: -1050, y: -300, z: -750, w: 850, h: 550, rotY: 60, rotZ: -1 },
  { side: 'right', x: 1050, y: -300, z: -900, w: 850, h: 550, rotY: -60, rotZ: 1 },
  // Low planes complete the alternating gallery wall.
  { side: 'left', x: -1050, y: 260, z: -200, w: 800, h: 520, rotY: 60, rotZ: -1 },
  { side: 'right', x: 1050, y: 260, z: -350, w: 800, h: 520, rotY: -60, rotZ: 1 },
];

const JEWELLERY_SLOTS: Slot[] = [
  { side: 'left', x: -1980, y: -20, z: -450, w: 1650, h: 1500, rotY: 60, rotZ: -1 },
  { side: 'right', x: 1980, y: -20, z: -650, w: 1650, h: 1500, rotY: -60, rotZ: 1 },
  { side: 'left', x: -1270, y: 240, z: -850, w: 850, h: 550, rotY: 60, rotZ: -1 },
  { side: 'right', x: 1270, y: 240, z: -1050, w: 850, h: 550, rotY: -60, rotZ: 1 },
];

const WORK: WorkItem[] = [
  // Food Section (4 images)
  { id: 'img3', client: 'Hero Focus', category: 'Photography', tone: 'dark', image: '/assets/food_sec/img3.webp' },
  { id: 'img4', client: 'Culinary Art', category: 'Photography', tone: 'dark', image: '/assets/food_sec/img4.webp' },
  { id: 'img7', client: 'Fresh Harvest', category: 'Photography', tone: 'light', image: '/assets/food_sec/img7.webp' },
  { id: 'img10', client: 'Gourmet Details', category: 'Photography', tone: 'light', image: '/assets/food_sec/img10.webp' },
  
  // Jewelry Section (4 images)
  { id: 'img8', client: 'Sparkling Gems', category: 'Photography', tone: 'dark', image: '/assets/jewellery_sec/img8.webp' },
  { id: 'img6', client: 'Delicate Curves', category: 'Photography', tone: 'light', image: '/assets/jewellery_sec/img6.webp' },
  { id: 'img5', client: 'Matcha Creativity', category: 'Photography', tone: 'light', image: '/assets/jewellery_sec/img5.webp' },
  { id: 'img9', client: 'Golden Glow', category: 'Photography', tone: 'dark', image: '/assets/jewellery_sec/img9.webp' },
];

function getPanelStyle(slot: Slot, scale: number): React.CSSProperties {
  const z = slot.z * scale;
  const x = slot.x * scale;
  const y = slot.y * scale;
  return { transform: `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), ${z}px) rotateY(${slot.rotY}deg) rotateZ(${slot.rotZ}deg)`, transformStyle: 'preserve-3d', width: slot.w * scale, height: slot.h * scale };
}

function getReflectedPanelStyle(slot: Slot, scale: number): React.CSSProperties {
  const z = slot.z * scale;
  const x = slot.x * scale;
  const y = (760 - slot.y) * scale;
  return { transform: `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), ${z}px) rotateY(${slot.rotY}deg) rotateZ(${slot.rotZ}deg) scaleY(-1)`, transformStyle: 'preserve-3d', opacity: 0.35, width: slot.w * scale, height: slot.h * scale, filter: 'blur(4px)', pointerEvents: 'none' };
}

function PlayIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>;
}

function WorkPanel({ item, style, isReflection, isMobile }: { item: WorkItem; style: React.CSSProperties; isReflection?: boolean; isMobile?: boolean }) {
  let imgStyle: React.CSSProperties | undefined = undefined;
  if (isMobile) {
    // Phone version: natural portrait cover display
    imgStyle = { objectFit: 'cover', objectPosition: 'center center' };
  } else {
    if (item.id === 'img8') {
      // "Pulling the image upward" to reveal the jewelry at the bottom of the frame
      imgStyle = { objectPosition: 'center 75%', objectFit: 'fill' };
    } else if (item.id === 'img6') {
      imgStyle = { objectFit: 'fill' };
    } else if (['img7', 'img10'].includes(item.id)) {
      imgStyle = { objectPosition: 'center 85%' };
    }
  }

  return <div className={`ew-panel ew-panel--${item.tone}`} style={{ ...style, ...(isReflection ? { maskImage: 'linear-gradient(to bottom, black 0%, transparent 60%)', WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 60%)' } : {}) }}>{item.image ? <img src={item.image} alt={item.client} className="ew-panel-image" style={imgStyle} /> : <div className="ew-panel-placeholder"><span className="ew-panel-mark">{item.client.charAt(0)}</span></div>}<svg className="ew-panel-frame" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 10 }}><rect x="0" y="0" width="100%" height="100%" fill="none" stroke="rgba(255, 255, 255, 0.7)" strokeWidth="4" /></svg>{!isReflection && item.video && <span className="ew-play-badge" aria-hidden="true"><PlayIcon /></span>}<div className="ew-panel-caption">{item.description ? <p className="ew-panel-line">{item.description}</p> : <><span className="ew-panel-client">{item.client}</span><span className="ew-panel-category">{item.category}</span></>}</div></div>;
}

function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      { threshold, rootMargin: '200px 0px 200px 0px' }
    );
    observer.observe(el);
    return () => observer.unobserve(el);
  }, [threshold]);
  return { ref, visible };
}

function RevealOnScroll({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, visible } = useScrollReveal(0.15);
  return <div ref={ref} className={`ew-reveal ${visible ? 'is-visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mql.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);
  return reduced;
}

interface Props {
  wave?: 'all' | 'food' | 'jewelry';
}

const ExperienceUs: React.FC<Props> = ({ wave = 'all' }) => {
  const reducedMotion = usePrefersReducedMotion();
  const { isMobile } = useContext(PovContext);

  // Filter slots and work items based on the wave
  const filteredSlots = useMemo(() => {
    let slotsToUse = [...FOOD_SLOTS, ...JEWELLERY_SLOTS];
    if (wave === 'food') slotsToUse = FOOD_SLOTS;
    else if (wave === 'jewelry') slotsToUse = JEWELLERY_SLOTS;
    return slotsToUse;
  }, [wave]);

  const filteredWork = useMemo(() => {
    if (wave === 'food') return WORK.slice(0, 4);
    if (wave === 'jewelry') return WORK.slice(4, 8);
    return WORK;
  }, [wave]);

  if (reducedMotion || isMobile) {
    return (
      <section className="ew-root ew-root--static" id={wave === 'food' ? 'experience-us' : undefined} style={{ padding: '2rem 1rem', width: '100%', boxSizing: 'border-box' }}>
        <div className="ew-heading" style={{ position: 'relative', top: 'auto', textAlign: 'center', marginBottom: '2rem' }}>
          <h2 className="ew-title" style={{ fontSize: 'clamp(1.8rem, 6vw, 2.5rem)', letterSpacing: '0.15em' }}>
            {wave === 'jewelry' ? 'JEWELRY & CRAFT' : 'EXPERIENCE US'}
          </h2>
          <p className="ew-tagline" style={{ marginTop: '0.5rem', color: 'rgba(255,255,255,0.7)' }}>
            {wave === 'jewelry' ? 'Precision, beauty, and timeless craft.' : 'A selection of what we’ve brought to life.'}
          </p>
        </div>
        <div className="ew-static-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.75rem', maxWidth: '1100px', margin: '0 auto' }}>
          {filteredWork.map((item, i) => (
            <RevealOnScroll key={item.id} delay={(i % 4) * 60}>
              <WorkPanel item={item} isMobile={isMobile} style={{ position: 'relative', width: '100%', height: 'auto', aspectRatio: '3/4', transform: 'none' }} />
            </RevealOnScroll>
          ))}
        </div>
      </section>
    );
  }

  const scale = 1;
  return (
    <section className="ew-root" id="experience-us">
      <div className="ew-stage">
        <PovTitleOverlay style={{ left: 0, right: 0, textAlign: 'center' }}>
          <div className="ew-heading" style={{ position: 'relative', top: 'auto', padding: '0 24px', opacity: wave === 'jewelry' ? 0 : 1 }}>
            <h2 className="ew-title">Experience Us</h2>
            <p className="ew-tagline">A selection of what we&apos;ve brought to life.</p>
          </div>
        </PovTitleOverlay>
        <div className="ew-scene" style={{ transformStyle: 'preserve-3d' }}>
          {filteredSlots
            .map((slot, i) => ({ slot, item: filteredWork[i % filteredWork.length], originalIndex: i }))
            .sort((a, b) => a.slot.z - b.slot.z)
            .map(({ slot, item, originalIndex }) => (
              <React.Fragment key={`group-${item.id}-${originalIndex}`}>
                <WorkPanel item={item} style={getPanelStyle(slot, scale)} />
                <WorkPanel item={item} style={getReflectedPanelStyle(slot, scale)} isReflection />
              </React.Fragment>
            ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceUs;

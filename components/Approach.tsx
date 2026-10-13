'use client';

import React, { useState, useEffect, useRef, useContext } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Grid } from '@react-three/drei';
import PovTitleOverlay from './PovTitleOverlay';
import TurbineR3F from './TurbineR3F';
import { PovContext } from './PovWorld';
import SceneContextShield from './SceneContextShield';

// drei's Grid reads its world matrix in useFrame, which is only up to date from
// the second frame on. Under frameloop="demand", request that second frame on mount.
function SettleGridFrames() {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    invalidate(2);
  }, [invalidate]);
  return null;
}

// Memoized so scroll-driven re-renders of Approach (PovContext) don't re-render the Canvas,
// which would reconfigure the root and force a redraw on every scroll frame.
const MethodGridCanvas = React.memo(function MethodGridCanvas() {
  return (
    <SceneContextShield>
      <Canvas frameloop="demand" style={{ position: 'absolute', inset: 0, zIndex: -1 }} camera={{ position: [0, 0, 1500], fov: 45 }}>
        <SettleGridFrames />
        <ambientLight intensity={0.5} />
        <Grid
          position={[0, -400, 0]}
          args={[2000, 2000]}
          cellSize={50}
          cellThickness={1}
          cellColor="#ffffff"
          sectionColor="#ffffff"
          fadeDistance={2000}
          infiniteGrid
        />
      </Canvas>
    </SceneContextShield>
  );
});

export const PRACTICES = [
  {
    code: '01',
    label: 'Foundations',
    heading: 'Foundations',
    tagline: 'Know what you\'re building.',
    cards: [
      { n: 'A', title: 'Clarity & Direction', items: ['Business Strategy', 'Market & Customer Research', 'Growth & Opportunity Strategy', 'Strategic Roadmapping'] },
      { n: 'B', title: 'Brand & Communication', items: ['Brand Strategy & Positioning', 'Brand Identity', 'Messaging & Copywriting', 'Personal Brand Strategy'] },
      { n: 'C', title: 'Legitimacy & Compliance', items: ['Business Registration & Setup', 'GST & Statutory Compliance', 'ISO & Certification Support', 'Compliance Documentation & Advisory'] },
    ],
  },
  {
    code: '02',
    label: 'Momentum',
    heading: 'Momentum',
    tagline: 'Turn clarity into movement.',
    cards: [
      { n: 'A', title: 'Content & Storytelling', items: ['Content Strategy', 'Social Media Content', 'Photography & Videography', 'Campaign Concepts & Creative Production'] },
      { n: 'B', title: 'Discovery & Visibility', items: ['SEO & Organic Search', 'Local Search Optimisation', 'Content Distribution', 'Online Reputation Management'] },
      { n: 'C', title: 'Acquisition & Performance', items: ['Performance Marketing', 'Paid Media Management', 'Lead Generation', 'Conversion Optimisation'] },
    ],
  },
  {
    code: '03',
    label: 'Systems',
    heading: 'Systems',
    tagline: 'Make the business work better.',
    cards: [
      { n: 'A', title: 'Digital Infrastructure', items: ['Websites', 'Web Applications', 'Mobile Applications', 'Custom Digital Platforms'] },
      { n: 'B', title: 'Workflow & Automation', items: ['CRM Systems & Automation', 'Sales Automation', 'HR Automation', 'Workflow & Process Automation'] },
      { n: 'C', title: 'Financial Operations', items: ['Bookkeeping', 'Taxation Services', 'Financial Reporting', 'CA & Financial Advisory'] },
    ],
  },
  {
    code: '04',
    label: 'Transformations',
    heading: 'Transformations',
    tagline: 'Become ready for what\'s next.',
    cards: [
      { n: 'A', title: 'Business Transformation', items: ['Business Transformation Strategy', 'Digital Transformation', 'Business Process Transformation', 'Reinvention & Strategic Change Projects'] },
      { n: 'B', title: 'Experience Innovation', items: ['Interactive Customer Experiences', 'AR Food & Product Visualisation', 'Interactive Menus & Catalogues', 'Custom Digital Experience Design'] },
      { n: 'C', title: 'Digital Protection', items: ['Cybersecurity Assessments', 'Website & Application Security', 'Digital Risk & Protection Implementation', 'Ongoing Security Support'] },
    ],
  },
];


// Inline SVG icons — no external dependency
function MinusIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" {...props}>
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function PlusIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" {...props}>
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function ArrowRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

const TargetIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>;
const SearchIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>;
const TrendingUpIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>;
const UsersIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
const BoxIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>;
const CheckSquareIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 11 12 14 22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg>;
const ShieldIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>;
const MessageIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>;

const getIcon = (idx: number) => {
  const icons = [TargetIcon, SearchIcon, TrendingUpIcon, UsersIcon, BoxIcon, MessageIcon, CheckSquareIcon, ShieldIcon];
  const Icon = icons[idx % icons.length];
  return <Icon />;
};

const getDesc = (title: string) => {
  const descs: Record<string, string> = {
    // 01 A
    'Business Strategy': 'Define where the business is going and how it should get there.',
    'Market & Customer Research': 'Understand your market, customers and the opportunities worth pursuing.',
    'Growth & Opportunity Strategy': 'Identify the most valuable opportunities and decide where to focus next.',
    'Strategic Roadmapping': 'Turn long-term ambitions into a clear, prioritised plan of action.',

    // 01 B
    'Brand Strategy & Positioning': 'Define what makes your business matter and where it stands.',
    'Brand Identity': 'Build a distinctive visual identity that reflects who you are.',
    'Messaging & Copywriting': 'Shape clear, compelling communication that people understand and remember.',
    'Personal Brand Strategy': 'Position individuals and founders as credible voices within their industry.',

    // 01 C
    'Business Registration & Setup': 'Establish the legal foundations needed to launch and operate properly.',
    'GST & Statutory Compliance': 'Manage essential registrations and requirements to keep the business compliant.',
    'ISO & Certification Support': 'Guide the business through recognised standards and certification requirements.',
    'Compliance Documentation & Advisory': 'Create the documentation and guidance needed to meet ongoing obligations.',

    // 02 A
    'Content Strategy': 'Build a clear plan for what to say, show and share.',
    'Social Media Content': 'Create consistent content that builds attention, relevance and connection.',
    'Photography & Videography': 'Capture the people, products and experiences behind the business.',
    'Campaign Concepts & Creative Production': 'Develop creative campaigns that turn ideas into memorable moments.',

    // 02 B
    'SEO & Organic Search': 'Improve your visibility when people actively search for what you offer.',
    'Local Search Optimisation': 'Help nearby customers discover and choose your business more easily.',
    'Content Distribution': 'Put the right content in the right places to expand reach.',
    'Online Reputation Management': 'Strengthen trust by monitoring, managing and improving how you\'re perceived.',

    // 02 C
    'Performance Marketing': 'Use data-driven campaigns to generate measurable business outcomes efficiently.',
    'Paid Media Management': 'Plan and manage paid campaigns that reach valuable audiences effectively.',
    'Lead Generation': 'Create systems and campaigns that turn interest into qualified opportunities.',
    'Conversion Optimisation': 'Improve the journey from attention and interest to meaningful action.',

    // 03 A
    'Websites': 'Create high-performing digital destinations built around your business and customers.',
    'Web Applications': 'Develop web-based tools that solve specific problems and improve experiences.',
    'Mobile Applications': 'Build useful mobile experiences designed around how people actually use them.',
    'Custom Digital Platforms': 'Create tailored digital platforms that support unique business requirements.',

    // 03 B
    'CRM Systems & Automation': 'Organise customer relationships and automate the work around managing them.',
    'Sales Automation': 'Streamline repetitive sales processes so teams can focus on closing opportunities.',
    'HR Automation': 'Simplify people operations by automating routine tasks and internal workflows.',
    'Workflow & Process Automation': 'Connect systems and automate processes to reduce unnecessary manual work.',

    // 03 C
    'Bookkeeping': 'Keep financial records organised, accurate and ready for better decisions.',
    'Taxation Services': 'Manage tax requirements with structured support and professional guidance.',
    'Financial Reporting': 'Turn financial information into clear reporting for stronger business oversight.',
    'CA & Financial Advisory': 'Access expert financial guidance for important business and compliance decisions.',

    // 04 A
    'Business Transformation Strategy': 'Identify what needs to change and create a practical path forward.',
    'Digital Transformation': 'Use the right technology to improve how the business operates and delivers.',
    'Business Process Transformation': 'Redesign outdated processes to create more efficient ways of working.',
    'Reinvention & Strategic Change Projects': 'Help established businesses adapt when their current approach no longer fits.',

    // 04 B
    'Interactive Customer Experiences': 'Design meaningful interactions that make the customer journey more engaging.',
    'AR Food & Product Visualisation': 'Use augmented reality to help customers experience products before choosing.',
    'Interactive Menus & Catalogues': 'Transform traditional menus and catalogues into richer digital experiences.',
    'Custom Digital Experience Design': 'Create unique digital experiences built around your customers and brand.',

    // 04 C
    'Cybersecurity Assessments': 'Identify security weaknesses before they become serious business risks.',
    'Website & Application Security': 'Strengthen digital products against threats, vulnerabilities and unauthorised access.',
    'Digital Risk & Protection Implementation': 'Implement practical safeguards to protect important systems, data and operations.',
    'Ongoing Security Support': 'Maintain stronger digital protection as threats and business requirements evolve.',
  };
  return descs[title] || '';
};




const PRACTICE_META: Record<string, { desc: string }> = {
  '01': { desc: 'Strong foundations create clarity, reduce risk and set you up for sustainable growth.' },
  '02': { desc: 'Consistent communication and targeted acquisition turn potential into compounding results.' },
  '03': { desc: 'Resilient digital and financial operations remove friction and allow your business to scale reliably.' },
  '04': { desc: 'Strategic reinvention, innovative customer experiences, and digital security prepare you for enduring leadership.' },
};

const Approach: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const { isMobile } = useContext(PovContext);
  const active = PRACTICES[activeIndex];
  const positions = ['left', 'center', 'right'] as const;

  // Touch swipe support for mobile
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const touchEndY = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchStartY.current = e.targetTouches[0].clientY;
    touchEndX.current = null;
    touchEndY.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
    touchEndY.current = e.targetTouches[0].clientY;
  };

  const handlePracticeChange = (index: number, cardIndex: number = 0) => {
    if (index !== activeIndex || cardIndex !== activeCardIndex) {
      setActiveIndex(index);
      setActiveCardIndex(cardIndex);
      setAnimKey(prev => prev + 1);
      setHoveredCard(null);
      setExpandedItem(null);
    }
  };

  const goToNextCard = () => {
    if (activeCardIndex < active.cards.length - 1) {
      setActiveCardIndex(prev => prev + 1);
      setAnimKey(prev => prev + 1);
      setExpandedItem(null);
    } else {
      const nextIssue = (activeIndex + 1) % PRACTICES.length;
      handlePracticeChange(nextIssue, 0);
    }
  };

  const goToPrevCard = () => {
    if (activeCardIndex > 0) {
      setActiveCardIndex(prev => prev - 1);
      setAnimKey(prev => prev + 1);
      setExpandedItem(null);
    } else {
      const prevIssue = (activeIndex - 1 + PRACTICES.length) % PRACTICES.length;
      handlePracticeChange(prevIssue, PRACTICES[prevIssue].cards.length - 1);
    }
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diffX = touchStartX.current - touchEndX.current;
    const diffY = (touchStartY.current !== null && touchEndY.current !== null)
      ? Math.abs(touchStartY.current - touchEndY.current)
      : 0;

    // Trigger swipe only when horizontal gesture dominates
    if (Math.abs(diffX) > 35 && Math.abs(diffX) > diffY) {
      if (diffX > 0) {
        goToNextCard();
      } else {
        goToPrevCard();
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
    touchEndX.current = null;
    touchEndY.current = null;
  };

  // Dedicated Mobile Layout rendering actual cards (A, B, C) matching Desktop
  if (isMobile) {
    const activeCard = active.cards[activeCardIndex];

    let prevCardPractice = active;
    let prevCard = active.cards[activeCardIndex - 1];
    let prevCardIdx = activeCardIndex - 1;
    if (activeCardIndex === 0) {
      const prevIssueIdx = (activeIndex - 1 + PRACTICES.length) % PRACTICES.length;
      prevCardPractice = PRACTICES[prevIssueIdx];
      prevCardIdx = prevCardPractice.cards.length - 1;
      prevCard = prevCardPractice.cards[prevCardIdx];
    }

    let nextCardPractice = active;
    let nextCard = active.cards[activeCardIndex + 1];
    let nextCardIdx = activeCardIndex + 1;
    if (activeCardIndex === active.cards.length - 1) {
      const nextIssueIdx = (activeIndex + 1) % PRACTICES.length;
      nextCardPractice = PRACTICES[nextIssueIdx];
      nextCardIdx = 0;
      nextCard = nextCardPractice.cards[0];
    }

    const renderMobileCard = (
      practice: typeof PRACTICES[0],
      card: typeof PRACTICES[0]['cards'][0],
      cardIdx: number,
      isPeek: boolean = false,
      onCardClick?: () => void
    ) => {
      return (
        <div
          className={`approach-mobile-paper-card np-mobile-card ${isPeek ? 'peek-paper' : 'active-paper'}`}
          onClick={onCardClick}
          role={isPeek ? 'button' : undefined}
          tabIndex={isPeek ? 0 : undefined}
        >
          {/* Authentic newspaper stacked edge layers on center card */}
          {!isPeek && (
            <>
              <div className="np-page-layer l3" />
              <div className="np-page-layer l2" />
              <div className="np-page-layer l1" />
            </>
          )}

          <div className="np-card-face">
            {/* Paper texture layers for authentic newsprint */}
            <div className="np-paper-texture" />
            <div className="np-paper-fibers" />
            <div className="np-paper-aging" />
            <div className="np-paper-fold" />

            {/* Newspaper masthead */}
            <div className="np-card-masthead">
              <div className="np-card-masthead-rule" />
              <div className="np-card-top">
                <span>BEDROCK STANDARD</span>
                <span>ISSUE {practice.code}</span>
              </div>
              <div className="np-card-masthead-rule" />
            </div>

            {/* Card letter & headline */}
            <div className="np-card-num">{card.n}</div>
            <h3 className="np-card-title">{card.title}</h3>

            {/* 4 service items list */}
            <div className="np-card-list">
              {card.items.map((item, itemIdx) => {
                const isExpanded = !isPeek && expandedItem === item;
                return (
                  <div
                    key={item}
                    className={`np-card-item ${isExpanded ? 'is-expanded' : ''}`}
                    onClick={(e) => {
                      if (isPeek) return;
                      e.stopPropagation();
                      setExpandedItem(isExpanded ? null : item);
                    }}
                  >
                    <div className="np-item-icon-col">
                      {getIcon(itemIdx + cardIdx * 3)}
                    </div>
                    <div className="np-item-content-col">
                      <div className="np-item-header">
                        <span className="np-item-title">{item}</span>
                        <span className="np-item-toggle">
                          {isExpanded ? <MinusIcon className="icon-minus" /> : <PlusIcon className="icon-plus" />}
                        </span>
                      </div>
                      {isExpanded && (
                        <div className="np-item-desc-wrapper">
                          <div className="np-item-desc mobile-visible">
                            {getDesc(item)}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Card Footer */}
            <div className="np-card-foot">
              <span>MAKE BETTER DECISIONS.</span>
              <span>BS-{practice.code}-F{card.n}</span>
            </div>
          </div>
        </div>
      );
    };

    return (
      <section className="approach-mobile-section" id="our-method">
        {/* Top Header */}
        <div className="approach-mobile-header">
          <div className="approach-mobile-eyebrow">
            <span className="eyebrow-active">{active.code}</span>
            <span className="eyebrow-sep"> / </span>
            <span className="eyebrow-total">04</span>
          </div>
          <h2 className="approach-mobile-heading">
            {active.heading}<span className="approach-mobile-dot">.</span>
          </h2>
          <p className="approach-mobile-subhead">{active.tagline}</p>
          <div className="approach-mobile-rule" />
          <p className="approach-mobile-desc">{PRACTICE_META[active.code]?.desc || ''}</p>
        </div>

        {/* Card Tabs (A, B, C) */}
        <div className="approach-mobile-cards-tabs">
          {active.cards.map((c, cIdx) => {
            const isSelected = activeCardIndex === cIdx;
            return (
              <button
                key={c.n}
                type="button"
                className={`mobile-card-tab-btn ${isSelected ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveCardIndex(cIdx);
                  setAnimKey(prev => prev + 1);
                  setExpandedItem(null);
                }}
                aria-label={`View Card ${c.n}: ${c.title}`}
              >
                <span className="card-tab-letter">{c.n}</span>
                <span className="card-tab-label">{c.title.split('&')[0].trim()}</span>
              </button>
            );
          })}
        </div>

        {/* Swipeable Newspaper Cards Carousel */}
        <div
          className="approach-mobile-carousel"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="approach-mobile-carousel-track">
            {/* Peek Prev Card */}
            <div
              className="approach-mobile-peek-card peek-left"
              onClick={goToPrevCard}
              role="button"
              tabIndex={0}
              aria-label={`Previous: Card ${prevCard.n} ${prevCard.title}`}
            >
              {renderMobileCard(prevCardPractice, prevCard, prevCardIdx, true, goToPrevCard)}
            </div>

            {/* Active Center Card */}
            <div className="approach-mobile-center-card" key={`mobile-card-${activeIndex}-${activeCardIndex}-${animKey}`}>
              {renderMobileCard(active, activeCard, activeCardIndex, false)}
            </div>

            {/* Peek Next Card */}
            <div
              className="approach-mobile-peek-card peek-right"
              onClick={goToNextCard}
              role="button"
              tabIndex={0}
              aria-label={`Next: Card ${nextCard.n} ${nextCard.title}`}
            >
              {renderMobileCard(nextCardPractice, nextCard, nextCardIdx, true, goToNextCard)}
            </div>
          </div>
        </div>

        {/* Bottom Timeline Navigation Track */}
        <div className="approach-mobile-timeline">
          <div className="timeline-connector-line" />
          <div className="timeline-nodes-row">
            {PRACTICES.map((p, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={p.code}
                  type="button"
                  className={`timeline-node-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => handlePracticeChange(idx, 0)}
                >
                  <div className={`timeline-node-dot ${isActive ? 'dot-active' : 'dot-inactive'}`} />
                  <span className="node-code">{p.code}</span>
                  <span className="node-label">{p.label.toUpperCase()}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Swipe to explore hint */}
        <div className="approach-mobile-swipe-footer">
          <button 
            type="button" 
            className="swipe-nav-arrow" 
            onClick={goToPrevCard}
            aria-label="Previous card"
          >
            ←
          </button>
          <span className="swipe-hint-text">
            CARD {activeCard.n} OF {active.cards.length} · SWIPE TO EXPLORE
          </span>
          <button 
            type="button" 
            className="swipe-nav-arrow" 
            onClick={goToNextCard}
            aria-label="Next card"
          >
            →
          </button>
        </div>
      </section>
    );
  }

  // Original Desktop Layout with 3D POV & Turbine dial
  return (
    <section className="np-root" id="our-method">
      {/* Header area projected onto 2D screen */}
      <PovTitleOverlay style={{ left: 'max(10vw, 320px)', zIndex: 20 }}>
        <div className="np-header">
          <div className="np-eyebrow">{active.code} /</div>
          <h2 className="np-heading">
            {active.heading}
            <span className="np-dot">.</span>
          </h2>
          <p className="np-tagline">{active.tagline}</p>
        </div>
      </PovTitleOverlay>

      {/* 3D Scene with fanned newspaper cards */}
      <div className="np-scene" style={{ pointerEvents: 'auto' }}>
        <MethodGridCanvas />

        <div className="np-fan" key={animKey}>
          {active.cards.map((card, i) => {
            const pos = positions[i];
            const isHovered = hoveredCard === i;
            return (
              <div
                key={card.n}
                className={`np-card ${isHovered ? 'np-card-hovered' : ''}`}
                data-pos={pos}
                onMouseEnter={() => setHoveredCard(i)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="np-page-layer l5" />
                <div className="np-page-layer l4" />
                <div className="np-page-layer l3" />
                <div className="np-page-layer l2" />
                <div className="np-page-layer l1" />
                <div className="np-card-face">
                  {/* Paper texture layers for authentic newsprint */}
                  <div className="np-paper-texture" />
                  <div className="np-paper-fibers" />
                  <div className="np-paper-aging" />
                  <div className="np-paper-fold" />

                  {/* Newspaper masthead */}
                  <div className="np-card-masthead">
                    <div className="np-card-masthead-rule" />
                    <div className="np-card-top">
                      <span>BEDROCK STANDARD</span>
                      <span>ISSUE {active.code}</span>
                    </div>
                    <div className="np-card-masthead-rule" />
                  </div>

                  {/* Card number and headline */}
                  <div className="np-card-num">{card.n}</div>
                  <h3 className="np-card-title">{card.title}</h3>

                  {/* Column rule + service items */}
                  <div className="np-card-list">
                    {card.items.map((item, itemIdx) => (
                      <div className="np-card-item" key={item}>
                        <div className="np-item-icon-col">
                          {getIcon(itemIdx + i * 3)}
                        </div>
                        <div className="np-item-content-col">
                          <div className="np-item-header">
                            <span className="np-item-title">{item}</span>
                            <span className="np-item-toggle">
                              <PlusIcon className="icon-plus" />
                              <MinusIcon className="icon-minus" />
                            </span>
                          </div>
                          <div className="np-item-desc-wrapper">
                            <div className="np-item-desc">
                              {getDesc(item)}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="np-card-foot">
                    <span>MAKE BETTER DECISIONS.</span>
                    <span>BS-{active.code}-F{card.n}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Turbine Navigation — slides in from the left on desktop only */}
      <PovTitleOverlay
        className="pov-turbine-overlay"
        style={{ top: 0, left: 0, width: '100vw', height: '100vh', pointerEvents: 'none' }}
      >
        {(overlayOpacity: number) => (
          <TurbineR3F
            activeIndex={activeIndex}
            onChange={handlePracticeChange}
            slideProgress={overlayOpacity}
          />
        )}
      </PovTitleOverlay>
    </section>
  );
};

export default Approach;


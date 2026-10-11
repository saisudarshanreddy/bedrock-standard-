'use client';

import React, { useState, useEffect, useRef, useContext } from 'react';
import { Canvas } from '@react-three/fiber';
import { Grid } from '@react-three/drei';
import PovTitleOverlay from './PovTitleOverlay';
import TurbineR3F from './TurbineR3F';
import { PovContext } from './PovWorld';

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




const MOBILE_PRACTICES = [
  {
    code: '01',
    heading: 'FOUNDATIONS',
    subhead: 'Establish what matters.',
    desc: 'Strong foundations create clarity, reduce risk and set you up for sustainable growth.',
    cardHeading: 'BUSINESS\nSTRATEGY',
    footerCode: 'BDS-01-001',
    services: [
      { name: 'STRATEGY', icon: TargetIcon, desc: 'Define where the business is going and how it should get there.' },
      { name: 'RESEARCH', icon: SearchIcon, desc: 'Understand your market, customers and the opportunities worth pursuing.' },
      { name: 'GO-TO-MARKET', icon: TrendingUpIcon, desc: 'Identify the most valuable opportunities and decide where to focus next.' },
      { name: 'BUSINESS ADVISORY', icon: UsersIcon, desc: 'Turn long-term ambitions into a clear, prioritised plan of action.' },
    ],
  },
  {
    code: '02',
    heading: 'MOMENTUM',
    subhead: 'Turn clarity into movement.',
    desc: 'Consistent momentum transforms ambition into measurable market presence, engagement, and revenue.',
    cardHeading: 'CONTENT &\nVISIBILITY',
    footerCode: 'BDS-02-001',
    services: [
      { name: 'CONTENT STRATEGY', icon: TargetIcon, desc: 'Build a clear plan for what to say, show and share.' },
      { name: 'DISCOVERY & SEO', icon: SearchIcon, desc: 'Improve your visibility when people actively search for what you offer.' },
      { name: 'PAID MEDIA', icon: TrendingUpIcon, desc: 'Plan and manage paid campaigns that reach valuable audiences effectively.' },
      { name: 'PERFORMANCE', icon: UsersIcon, desc: 'Improve the journey from attention and interest to meaningful action.' },
    ],
  },
  {
    code: '03',
    heading: 'SYSTEMS',
    subhead: 'Make the business work better.',
    desc: 'Resilient digital and financial operations remove friction and allow your business to scale reliably.',
    cardHeading: 'DIGITAL\nPLATFORMS',
    footerCode: 'BDS-03-001',
    services: [
      { name: 'WEBSITES & APPS', icon: BoxIcon, desc: 'Create high-performing digital destinations built around your business.' },
      { name: 'WORKFLOW & CRM', icon: CheckSquareIcon, desc: 'Organise customer relationships and automate repetitive workflows.' },
      { name: 'FINANCIAL OPS', icon: TrendingUpIcon, desc: 'Keep financial records organised, accurate and ready for better decisions.' },
      { name: 'BUSINESS ADVISORY', icon: UsersIcon, desc: 'Access expert financial and compliance guidance for business decisions.' },
    ],
  },
  {
    code: '04',
    heading: 'TRANSFORMATIONS',
    subhead: 'Become ready for what\'s next.',
    desc: 'Strategic reinvention, innovative customer experiences, and digital security prepare you for enduring leadership.',
    cardHeading: 'EXPERIENCE &\nINNOVATION',
    footerCode: 'BDS-04-001',
    services: [
      { name: 'TRANSFORMATION', icon: TrendingUpIcon, desc: 'Identify what needs to change and create a practical path forward.' },
      { name: 'AR & EXPERIENCES', icon: BoxIcon, desc: 'Design interactive experiences that make customer engagement memorable.' },
      { name: 'DIGITAL SECURITY', icon: ShieldIcon, desc: 'Strengthen digital products and protect sensitive operations from threats.' },
      { name: 'REINVENTION', icon: TargetIcon, desc: 'Help established businesses adapt when their current approach no longer fits.' },
    ],
  },
];

const Approach: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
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

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diffX = touchStartX.current - touchEndX.current;
    const diffY = (touchStartY.current !== null && touchEndY.current !== null)
      ? Math.abs(touchStartY.current - touchEndY.current)
      : 0;

    // Trigger swipe only when horizontal gesture dominates
    if (Math.abs(diffX) > 35 && Math.abs(diffX) > diffY) {
      if (diffX > 0) {
        // Swiped left -> next issue
        handlePracticeChange((activeIndex + 1) % MOBILE_PRACTICES.length);
      } else {
        // Swiped right -> prev issue
        handlePracticeChange((activeIndex - 1 + MOBILE_PRACTICES.length) % MOBILE_PRACTICES.length);
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
    touchEndX.current = null;
    touchEndY.current = null;
  };

  const handlePracticeChange = (index: number) => {
    if (index !== activeIndex) {
      setActiveIndex(index);
      setAnimKey(prev => prev + 1);
      setHoveredCard(null);
      setExpandedItem(null);
    }
  };

  // Dedicated Mobile Layout matching user's reference picture
  if (isMobile) {
    const prevIndex = (activeIndex - 1 + MOBILE_PRACTICES.length) % MOBILE_PRACTICES.length;
    const nextIndex = (activeIndex + 1) % MOBILE_PRACTICES.length;
    const currentPractice = MOBILE_PRACTICES[activeIndex];
    const prevPractice = MOBILE_PRACTICES[prevIndex];
    const nextPractice = MOBILE_PRACTICES[nextIndex];

    return (
      <section className="approach-mobile-section" id="our-method">
        {/* Top Header matching reference */}
        <div className="approach-mobile-header">
          <div className="approach-mobile-eyebrow">
            <span className="eyebrow-active">{currentPractice.code}</span>
            <span className="eyebrow-sep"> / </span>
            <span className="eyebrow-total">04</span>
          </div>
          <h2 className="approach-mobile-heading">
            {currentPractice.heading}<span className="approach-mobile-dot">.</span>
          </h2>
          <p className="approach-mobile-subhead">{currentPractice.subhead}</p>
          <div className="approach-mobile-rule" />
          <p className="approach-mobile-desc">{currentPractice.desc}</p>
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
              onClick={() => handlePracticeChange(prevIndex)}
              role="button"
              tabIndex={0}
              aria-label={`Previous: ${prevPractice.heading}`}
            >
              <div className="approach-mobile-paper-card">
                <div className="card-top-bar">
                  <span>BEDROCK STANDARD</span>
                  <span>ISSUE {prevPractice.code}</span>
                </div>
                <div className="card-header-block">
                  <div className="card-big-num">{prevPractice.code}</div>
                  <h3 className="card-heading">{prevPractice.cardHeading}</h3>
                </div>
                <div className="card-items-list peek-items">
                  {prevPractice.services.map((s) => {
                    const IconComp = s.icon;
                    return (
                      <div key={s.name} className="card-service-row">
                        <div className="service-row-main">
                          <div className="service-row-left">
                            <span className="service-icon"><IconComp /></span>
                            <span className="service-name">{s.name}</span>
                          </div>
                          <span className="service-toggle">+</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="card-bottom-bar">
                  <span>MAKE BETTER DECISIONS.</span>
                  <span>{prevPractice.footerCode}</span>
                </div>
              </div>
            </div>

            {/* Active Center Card */}
            <div className="approach-mobile-center-card" key={`mobile-card-${animKey}`}>
              <div className="approach-mobile-paper-card active-paper">
                <div className="card-top-bar">
                  <span>BEDROCK STANDARD</span>
                  <span>ISSUE {currentPractice.code}</span>
                </div>
                
                <div className="card-header-block">
                  <div className="card-big-num">{currentPractice.code}</div>
                  <h3 className="card-heading">{currentPractice.cardHeading}</h3>
                </div>

                <div className="card-items-list">
                  {currentPractice.services.map((item) => {
                    const isExpanded = expandedItem === item.name;
                    const IconComp = item.icon;
                    return (
                      <div 
                        key={item.name} 
                        className={`card-service-row ${isExpanded ? 'is-expanded' : ''}`}
                        onClick={() => setExpandedItem(isExpanded ? null : item.name)}
                      >
                        <div className="service-row-main">
                          <div className="service-row-left">
                            <span className="service-icon"><IconComp /></span>
                            <span className="service-name">{item.name}</span>
                          </div>
                          <span className="service-toggle">{isExpanded ? '−' : '+'}</span>
                        </div>
                        {isExpanded && (
                          <div className="service-expanded-desc">
                            {item.desc}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="card-bottom-bar">
                  <span>MAKE BETTER DECISIONS.</span>
                  <span>{currentPractice.footerCode}</span>
                </div>
              </div>
            </div>

            {/* Peek Next Card */}
            <div 
              className="approach-mobile-peek-card peek-right"
              onClick={() => handlePracticeChange(nextIndex)}
              role="button"
              tabIndex={0}
              aria-label={`Next: ${nextPractice.heading}`}
            >
              <div className="approach-mobile-paper-card">
                <div className="card-top-bar">
                  <span>BEDROCK STANDARD</span>
                  <span>ISSUE {nextPractice.code}</span>
                </div>
                <div className="card-header-block">
                  <div className="card-big-num">{nextPractice.code}</div>
                  <h3 className="card-heading">{nextPractice.cardHeading}</h3>
                </div>
                <div className="card-items-list peek-items">
                  {nextPractice.services.map((s) => {
                    const IconComp = s.icon;
                    return (
                      <div key={s.name} className="card-service-row">
                        <div className="service-row-main">
                          <div className="service-row-left">
                            <span className="service-icon"><IconComp /></span>
                            <span className="service-name">{s.name}</span>
                          </div>
                          <span className="service-toggle">+</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="card-bottom-bar">
                  <span>MAKE BETTER DECISIONS.</span>
                  <span>{nextPractice.footerCode}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Timeline Navigation Track */}
        <div className="approach-mobile-timeline">
          <div className="timeline-connector-line" />
          <div className="timeline-nodes-row">
            {MOBILE_PRACTICES.map((p, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={p.code}
                  type="button"
                  className={`timeline-node-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => handlePracticeChange(idx)}
                >
                  <div className={`timeline-node-dot ${isActive ? 'dot-active' : 'dot-inactive'}`} />
                  <span className="node-code">{p.code}</span>
                  <span className="node-label">{p.heading}</span>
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
            onClick={() => handlePracticeChange(prevIndex)}
            aria-label="Previous practice"
          >
            ←
          </button>
          <span className="swipe-hint-text">SWIPE TO EXPLORE</span>
          <button 
            type="button" 
            className="swipe-nav-arrow" 
            onClick={() => handlePracticeChange(nextIndex)}
            aria-label="Next practice"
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
        <Canvas style={{ position: 'absolute', inset: 0, zIndex: -1 }} camera={{ position: [0, 0, 1500], fov: 45 }}>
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


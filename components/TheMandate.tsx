'use client';

import React, { Suspense, useContext } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import PovTitleOverlay from './PovTitleOverlay';
import StoneSlab3D from './StoneSlab3D';
import { PovContext } from './PovWorld';
import SceneContextShield from './SceneContextShield';

export default function TheMandate() {
  const { isMobile } = useContext(PovContext);

  if (isMobile) {
    return (
      <div id="the-mandate" className="mandate-mobile-wrapper">
        <div className="mandate-mobile-header">
          <div className="mandate-mobile-eyebrow">THE MANDATE</div>
          <h2 className="mandate-mobile-title">
            THE  MANDATE<span className="mandate-mobile-dot">.</span>
          </h2>
          <p className="mandate-mobile-desc">
            Different businesses require different levels of involvement.
            We structure every engagement around what the business actually needs —
            from a strategic decision to a defined build, an ongoing partnership,
            or something worth building together.
          </p>
        </div>

        {/* 2x2 Stone Slabs Grid matching desktop texture and layout */}
        <div className="mandate-mobile-grid">
          {/* 01 ADVISORY */}
          <div className="mandate-stone-card">
            <div className="mandate-stone-top">
              <div className="mandate-stone-num-wrap">
                <span className="mandate-stone-num">01</span>
                <span className="mandate-stone-num-line" />
              </div>
              <div className="mandate-stone-icon">
                <svg width="38" height="38" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="22" cy="22" r="19" stroke="#1c1a18" strokeWidth="1.5" />
                  <g transform="rotate(-30 22 22)">
                    <polygon points="22,6 26.5,22 22,20 17.5,22" fill="#1c1a18" stroke="#1c1a18" strokeWidth="0.8" />
                    <polygon points="22,38 26.5,22 22,24 17.5,22" fill="none" stroke="#1c1a18" strokeWidth="1.2" strokeLinejoin="round" />
                  </g>
                </svg>
              </div>
            </div>

            <div className="mandate-stone-body">
              <h3 className="mandate-stone-title">ADVISORY</h3>
              <p className="mandate-stone-desc">
                A decision before{'\n'}a commitment.
              </p>
            </div>

            <div className="mandate-stone-footer">
              <svg width="18" height="10" viewBox="0 0 22 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 5H19M19 5L14.5 1M19 5L14.5 9" stroke="#1c1a18" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="mandate-stone-learn">LEARN MORE</span>
            </div>
          </div>

          {/* 02 PROJECT */}
          <div className="mandate-stone-card">
            <div className="mandate-stone-top">
              <div className="mandate-stone-num-wrap">
                <span className="mandate-stone-num">02</span>
                <span className="mandate-stone-num-line" />
              </div>
              <div className="mandate-stone-icon">
                <svg width="38" height="38" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <polygon points="22,7 36,15 22,23 8,15" stroke="#1c1a18" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
                  <line x1="8" y1="15" x2="8" y2="30" stroke="#1c1a18" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="22" y1="23" x2="22" y2="38" stroke="#1c1a18" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="36" y1="15" x2="36" y2="30" stroke="#1c1a18" strokeWidth="1.5" strokeLinecap="round" />
                  <polyline points="8,30 22,38 36,30" stroke="#1c1a18" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
                </svg>
              </div>
            </div>

            <div className="mandate-stone-body">
              <h3 className="mandate-stone-title">PROJECT</h3>
              <p className="mandate-stone-desc">
                A defined{'\n'}mandate.
              </p>
            </div>

            <div className="mandate-stone-footer">
              <svg width="18" height="10" viewBox="0 0 22 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 5H19M19 5L14.5 1M19 5L14.5 9" stroke="#1c1a18" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="mandate-stone-learn">LEARN MORE</span>
            </div>
          </div>

          {/* 03 PARTNERSHIP */}
          <div className="mandate-stone-card">
            <div className="mandate-stone-top">
              <div className="mandate-stone-num-wrap">
                <span className="mandate-stone-num">03</span>
                <span className="mandate-stone-num-line" />
              </div>
              <div className="mandate-stone-icon">
                <svg width="38" height="38" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="17" cy="17" r="10.5" stroke="#1c1a18" strokeWidth="1.3" fill="none" />
                  <circle cx="27" cy="17" r="10.5" stroke="#1c1a18" strokeWidth="1.3" fill="none" />
                  <circle cx="17" cy="27" r="10.5" stroke="#1c1a18" strokeWidth="1.3" fill="none" />
                  <circle cx="27" cy="27" r="10.5" stroke="#1c1a18" strokeWidth="1.3" fill="none" />
                </svg>
              </div>
            </div>

            <div className="mandate-stone-body">
              <h3 className="mandate-stone-title">PARTNERSHIP</h3>
              <p className="mandate-stone-desc">
                An ongoing{'\n'}presence.
              </p>
            </div>

            <div className="mandate-stone-footer">
              <svg width="18" height="10" viewBox="0 0 22 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 5H19M19 5L14.5 1M19 5L14.5 9" stroke="#1c1a18" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="mandate-stone-learn">LEARN MORE</span>
            </div>
          </div>

          {/* 04 VENTURE */}
          <div className="mandate-stone-card">
            <div className="mandate-stone-top">
              <div className="mandate-stone-num-wrap">
                <span className="mandate-stone-num">04</span>
                <span className="mandate-stone-num-line" />
              </div>
              <div className="mandate-stone-icon">
                <svg width="38" height="38" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="7" y="7" width="30" height="30" stroke="#1c1a18" strokeWidth="1.5" fill="none" />
                  <line x1="14" y1="30" x2="28" y2="16" stroke="#1c1a18" strokeWidth="1.8" strokeLinecap="round" />
                  <polyline points="20,16 28,16 28,24" stroke="#1c1a18" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </div>
            </div>

            <div className="mandate-stone-body">
              <h3 className="mandate-stone-title">VENTURE</h3>
              <p className="mandate-stone-desc">
                Something worth{'\n'}building together.
              </p>
            </div>

            <div className="mandate-stone-footer">
              <svg width="18" height="10" viewBox="0 0 22 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 5H19M19 5L14.5 1M19 5L14.5 9" stroke="#1c1a18" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="mandate-stone-learn">LEARN MORE</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mandate-mobile-bottom">
          <div className="mandate-mobile-bottom-bar" />
          <div className="mandate-mobile-bottom-text">
            SELECTIVE BY DESIGN.
          </div>
        </div>
      </div>
    );
  }
  return (
    <div id="the-mandate" style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      {/* 2D Content Layer */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 20, pointerEvents: 'none' }}>
        <section className="mandate-section" style={{ height: '100%' }}>
      {/* 2D Stationary Elements */}
      <PovTitleOverlay>
        <div className="mandate-timeline-container" style={{ height: '76vh' }}>
          {/* Vertical Line */}
          <div className="mandate-timeline-line" style={{ height: '100%', bottom: 'auto' }}></div>

          <div className="mandate-content" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
            
            {/* Top Section */}
            <div className="mandate-header-row" style={{ marginBottom: 0 }}>
              <div className="mandate-number">
                01
                <div className="mandate-number-dot"></div>
              </div>

              <div className="mandate-eyebrow">The Mandate</div>
              <h2 className="mandate-title">
                The Mandate<span className="mandate-title-dot">.</span>
              </h2>

              <p className="mandate-desc">
                Different businesses require different levels of involvement.
                We structure every engagement around what the business actually needs —
                from a strategic decision to a defined build, an ongoing partnership,
                or something worth building together.
              </p>
            </div>
            
          </div>
        </div>
      </PovTitleOverlay>

      {/* Centered Footer Overlay */}
      <PovTitleOverlay style={{ top: 'auto', bottom: '1vh', left: '0', width: '100vw', display: 'flex', justifyContent: 'center' }}>
        <div className="mandate-footer">
          <div className="mandate-selective" style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.8rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: 'var(--color-text-secondary)'
          }}>Selective by design.</div>
        </div>
      </PovTitleOverlay>

        </section>
      </div>

      {/*
        Portaled outside the POV World to prevent the CSS 3D fly-through effect
        while still fading in/out based on milestone position.
      */}
      <PovTitleOverlay style={{ top: 0, left: 0, width: '100vw', height: '100vh', pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', width: '100vw', height: '100vh', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', zIndex: 10, pointerEvents: 'auto' }}>
          <MandateCanvas />
      </div>
      </PovTitleOverlay>
    </div>
  );
}

// Memoized so scroll-driven re-renders of TheMandate (PovContext) do not re-render the
// Canvas: every Canvas re-render reconfigures the root and forces a redraw of all four slabs.
const MandateCanvas = React.memo(function MandateCanvas() {
  return (
    <SceneContextShield>
      <Canvas shadows dpr={[1, 1.5]} frameloop="demand" style={{ position: 'absolute', inset: 0, zIndex: -1 }} camera={{ position: [0, 0, 10], fov: 42 }}>
      {/* Enhanced Ambient Lighting and Environment for Occlusion */}
      <ambientLight intensity={0.4} color="#ffe8d6" />
      <Environment preset="city" />

      {/* Strong Directional Light (Sharp shadows to bring out texture) */}
      <directionalLight
        position={[20, 20, 15]}
        intensity={3.5}
        color="#ffe5cc"
        castShadow
        shadow-bias={-0.0005}
        shadow-mapSize={[2048, 2048]}
      />

      {/* Subtle Rim/Top Light */}
      <spotLight
        position={[0, 20, -10]}
        intensity={2.0}
        color="#b3d4ff"
        angle={0.6}
        penumbra={0.8}
        castShadow
      />

      {/* Gentle Fill Light (Straight-on to lift front shadows) */}
      <directionalLight
        position={[0, 5, 20]}
        intensity={0.15}
        color="#ffebdb"
      />

      <Suspense fallback={null}>
        <group position={[0, 0, 0]} scale={[0.8, 0.8, 0.8]}>
          <StoneSlab3D
            position={[-4.2, 0, 0]}
            rotation={[0, 0, 0]}
            scale={0.014}
            number="01"
            title="ADVISORY"
            description={"A decision before\na commitment."}
            iconType="compass"
          />
          <StoneSlab3D
            position={[-1.4, 0, 0]}
            rotation={[0, 0, 0]}
            scale={0.014}
            number="02"
            title="PROJECT"
            description={"A defined\nmandate."}
            iconType="cube"
          />
          <StoneSlab3D
            position={[1.4, 0, 0]}
            rotation={[0, 0, 0]}
            scale={0.014}
            number="03"
            title="PARTNERSHIP"
            description={"An ongoing\npresence."}
            iconType="venn"
          />
          <StoneSlab3D
            position={[4.2, 0, 0]}
            rotation={[0, 0, 0]}
            scale={0.014}
            number="04"
            title="VENTURE"
            description={"Something worth\nbuilding together."}
            iconType="arrow"
          />
        </group>
      </Suspense>
      </Canvas>
    </SceneContextShield>
  );
});

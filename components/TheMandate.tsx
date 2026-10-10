'use client';

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import PovTitleOverlay from './PovTitleOverlay';
import StoneSlab3D from './StoneSlab3D';



export default function TheMandate() {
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
          <Canvas shadows style={{ position: 'absolute', inset: 0, zIndex: -1 }} camera={{ position: [0, 0, 10], fov: 42 }}>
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
      </div>
      </PovTitleOverlay>
    </div>
  );
}

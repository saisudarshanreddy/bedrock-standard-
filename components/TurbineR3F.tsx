import React, { useState, useRef, useEffect, useMemo, useLayoutEffect, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Text, OrthographicCamera } from '@react-three/drei';
import * as THREE from 'three';
import { PRACTICES } from './Approach';
import SceneContextShield from './SceneContextShield';

const r1 = 60;
const r2 = 230;

function useGradientTexture() {
  return useMemo(() => {
    if (typeof document === 'undefined') return null;
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const context = canvas.getContext('2d');
    if (context) {
      const gradient = context.createLinearGradient(0, 256, 256, 0);
      // Rich deep purple to a bright vibrant purple, highly opaque
      gradient.addColorStop(0, 'rgba(40, 20, 90, 0.6)');
      gradient.addColorStop(1, 'rgba(110, 60, 210, 0.85)');
      context.fillStyle = gradient;
      context.fillRect(0, 0, 256, 256);
    }
    return new THREE.CanvasTexture(canvas);
  }, []);
}

function TurbineScene({ activeIndex, onChange }: { activeIndex: number, onChange: (idx: number) => void }) {
  const [rotationOffset, setRotationOffset] = useState(activeIndex + 1);
  const prevActiveRef = useRef(activeIndex);
  
  useEffect(() => {
    if (activeIndex !== prevActiveRef.current) {
      let diff = activeIndex - prevActiveRef.current;
      if (diff > 2) diff -= 4;
      if (diff < -2) diff += 4;
      setRotationOffset(prev => prev + diff);
      prevActiveRef.current = activeIndex;
    }
  }, [activeIndex]);

  // Target rotation in radians
  const targetRotation = (rotationOffset * 60 - 60) * (Math.PI / 180);
  
  const groupRef = useRef<THREE.Group>(null);
  const invalidate = useThree((s) => s.invalidate);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group || group.rotation.z === targetRotation) return;

    // Delta is capped because on-demand frames report the whole idle gap as delta
    const z = THREE.MathUtils.damp(group.rotation.z, targetRotation, 4, Math.min(delta, 1 / 30));
    group.rotation.z = Math.abs(z - targetRotation) < 1e-4 ? targetRotation : z;

    // Keep requesting frames until settled; the extra frame after snapping
    // lets the counter-rotating text catch up
    invalidate();
  });

  const sectors = useMemo(() => {
    const s = [];
    for (let i = rotationOffset - 3; i <= rotationOffset + 3; i++) {
      const dataIndex = (((i - 1) % 4) + 4) % 4;
      const practice = PRACTICES[dataIndex];
      s.push({
        absoluteIndex: i,
        dataIndex: dataIndex,
        start: i * 60,
        end: (i + 1) * 60,
        label: practice.heading.toUpperCase(),
        code: practice.code,
      });
    }
    return s;
  }, [rotationOffset]);

  const gradientTexture = useGradientTexture();
  // Clip the LEFT half (x < 0), keep the RIGHT half (x >= 0).
  // Plane normal (1,0,0): kept where x >= 0, clipped where x < 0.
  const clipPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(1, 0, 0), 0), []);

  const inactiveMat = useMemo(() => new THREE.MeshBasicMaterial({ 
    color: 0x111111, transparent: true, opacity: 0.6, side: THREE.DoubleSide, clippingPlanes: [clipPlane] 
  }), [clipPlane]);
  
  const activeMat = useMemo(() => new THREE.MeshBasicMaterial({ 
    map: gradientTexture, transparent: true, side: THREE.DoubleSide, clippingPlanes: [clipPlane] 
  }), [gradientTexture, clipPlane]);

  return (
    <group position={[0, 0, 0]}>
      {/* Outer Ring */}
      <mesh frustumCulled={true}>
        <ringGeometry args={[r2 + 14.5, r2 + 15.5, 64, 1, -Math.PI/2, Math.PI]} />
        <meshBasicMaterial color="#333333" transparent opacity={0.5} clippingPlanes={[clipPlane]} />
      </mesh>

      <group ref={groupRef}>
        {/* Progress Track (Active Arc on outer ring) */}
        <mesh frustumCulled={true}>
          <ringGeometry args={[r2 + 14, r2 + 16, 64, 1, (90 - (rotationOffset + 1) * 60) * Math.PI/180, 60 * Math.PI/180]} />
          <meshBasicMaterial color="#9656ff" clippingPlanes={[clipPlane]} />
        </mesh>
        
        {/* Clockwise Arrowhead at the end of the Progress Track */}
        <mesh 
          position={[
            (r2 + 15) * Math.cos((90 - (rotationOffset + 1) * 60) * Math.PI/180),
            (r2 + 15) * Math.sin((90 - (rotationOffset + 1) * 60) * Math.PI/180),
            0
          ]} 
          rotation={[0, 0, (90 - (rotationOffset + 1) * 60) * Math.PI/180 - Math.PI/2]}
          frustumCulled={true}
        >
          {/* circleGeometry with 3 segments creates a triangle */}
          <circleGeometry args={[4, 3]} />
          <meshBasicMaterial color="#9656ff" clippingPlanes={[clipPlane]} />
        </mesh>

        {/* Sectors */}
        {sectors.map(sec => {
          const isActive = sec.absoluteIndex === rotationOffset;
          const thetaStart = (90 - sec.end) * Math.PI / 180;
          const thetaLength = 60 * Math.PI / 180;
          const midRad = thetaStart + thetaLength / 2;
          
          return (
            <group key={sec.absoluteIndex}>
              <mesh frustumCulled={true} onClick={() => onChange(sec.dataIndex)} onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = 'auto' }}>
                <ringGeometry args={[r1, r2, 32, 1, thetaStart, thetaLength]} />
                <primitive object={isActive ? activeMat : inactiveMat} attach="material" />
              </mesh>
              
              {/* Stroke outlines (arcs) */}
              <mesh frustumCulled={true}>
                <ringGeometry args={[r2 - 3, r2, 64, 1, thetaStart, thetaLength]} />
                <meshBasicMaterial color={isActive ? "#cbb4ff" : "#ffffff"} transparent opacity={isActive ? 1 : 0.15} clippingPlanes={[clipPlane]} />
              </mesh>
              <mesh frustumCulled={true}>
                <ringGeometry args={[r1, r1 + 3, 64, 1, thetaStart, thetaLength]} />
                <meshBasicMaterial color={isActive ? "#cbb4ff" : "#ffffff"} transparent opacity={isActive ? 1 : 0.15} clippingPlanes={[clipPlane]} />
              </mesh>

              {/* Radial strokes (separating wedges) */}
              <group rotation={[0, 0, thetaStart]}>
                <mesh frustumCulled={true} position={[r1 + (r2 - r1) / 2, 0, 0]}>
                  <planeGeometry args={[r2 - r1, 3]} />
                  <meshBasicMaterial color={isActive ? "#cbb4ff" : "#ffffff"} transparent opacity={isActive ? 1 : 0.15} clippingPlanes={[clipPlane]} />
                </mesh>
              </group>
              <group rotation={[0, 0, thetaStart + thetaLength]}>
                <mesh frustumCulled={true} position={[r1 + (r2 - r1) / 2, 0, 0]}>
                  <planeGeometry args={[r2 - r1, 3]} />
                  <meshBasicMaterial color={isActive ? "#cbb4ff" : "#ffffff"} transparent opacity={isActive ? 1 : 0.15} clippingPlanes={[clipPlane]} />
                </mesh>
              </group>

              {/* Counter-rotating Text */}
              <CounterRotatingText midRad={midRad} r={r1 + (r2 - r1)/2} code={sec.code} label={sec.label} isActive={isActive} parentGroupRef={groupRef} clipPlane={clipPlane} />
            </group>
          );
        })}
      </group>

      {/* Center circles */}
      <mesh frustumCulled={true}>
        <circleGeometry args={[r1, 32]} />
        <meshBasicMaterial color="#111111" />
      </mesh>
      <mesh frustumCulled={true}>
        <circleGeometry args={[4, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

interface CounterRotatingTextProps {
  midRad: number;
  r: number;
  code: string;
  label: string;
  isActive: boolean;
  parentGroupRef: React.RefObject<THREE.Group | null>;
  clipPlane: THREE.Plane;
}

function CounterRotatingText({ midRad, r, code, label, isActive, parentGroupRef, clipPlane }: CounterRotatingTextProps) {
  const textRef = useRef<THREE.Group>(null);
  
  const x = Math.cos(midRad) * r;
  const y = Math.sin(midRad) * r;

  useFrame(() => {
    if (textRef.current && parentGroupRef.current) {
      textRef.current.rotation.z = -parentGroupRef.current.rotation.z;
    }
  });

  return (
    <group position={[x, y, 0]} ref={textRef}>
      <Text position={[0, 8, 0]} fontSize={24} color={isActive ? '#ffffff' : 'rgba(255,255,255,0.4)'} anchorX="center" anchorY="middle" material-clippingPlanes={[clipPlane]}>
        {code}
      </Text>
      <Text position={[0, -12, 0]} fontSize={10} color={isActive ? '#ffffff' : 'rgba(255,255,255,0.4)'} anchorX="center" anchorY="middle" material-clippingPlanes={[clipPlane]}>
        {label}
      </Text>
    </group>
  );
}

export default function TurbineR3F({ activeIndex, onChange, slideProgress = 1 }: { activeIndex: number, onChange: (idx: number) => void, slideProgress?: number }) {
  // The CSS `.turbine-wrapper` positions the 300×500 box so its right edge
  // (x = 300px, i.e. cx + 150) sits at the left edge of the viewport.
  // The old SVG used `overflow: visible` to let the right half of the turbine
  // (radius 250px past center) bleed rightward out of the box.
  //
  // A <canvas> element CANNOT overflow — pixels outside its bounds are clipped.
  // So we make the canvas wider (400px) to contain the full right half,
  // and shift the camera so the turbine center (world x=0) maps to the
  // left edge of the canvas (i.e. camera left = 0, right = 400).

  // Slide animation: when slideProgress < 1, push the turbine further left
  // Using -600px ensures it slides completely off the screen smoothly before opacity reaches 0.
  // Apply an ease-out curve so the motion feels snappy and natural instead of rigidly linear.
  const easeProgress = 1 - Math.pow(1 - slideProgress, 3);
  const slideOffset = (1 - easeProgress) * -600;

  // Stable handler so the memoized canvas below doesn't re-render on every scroll frame
  // (Approach passes a fresh onChange each render).
  const onChangeRef = useRef(onChange);
  useLayoutEffect(() => {
    onChangeRef.current = onChange;
  });
  const stableOnChange = useCallback((idx: number) => onChangeRef.current(idx), []);

  return (
    <div
      className="turbine-wrapper"
      style={{
        transform: `translateY(-50%) translateX(${slideOffset}px)`
      }}
    >
      <TurbineCanvas activeIndex={activeIndex} onChange={stableOnChange} />
      <div className="turbine-hint">
        <div className="turbine-hint-icon">⟳</div>
        ROTATE TO EXPLORE
      </div>
      <div className="turbine-divider" />
    </div>
  );
}

// Memoized: every Canvas re-render reconfigures the root and forces a redraw, so it should
// only re-render when the active practice changes, not when the page scrolls.
const TurbineCanvas = React.memo(function TurbineCanvas({ activeIndex, onChange }: { activeIndex: number, onChange: (idx: number) => void }) {
  const dragStartY = useRef<number | null>(null);
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartY.current = e.clientY;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (dragStartY.current !== null) {
      if (debounceTimer.current) return;
      const delta = e.clientY - dragStartY.current;
      if (Math.abs(delta) > 30) {
        if (delta > 0) {
          onChange((activeIndex - 1 + 4) % 4);
        } else {
          onChange((activeIndex + 1) % 4);
        }
        dragStartY.current = e.clientY;
        debounceTimer.current = setTimeout(() => { debounceTimer.current = null; }, 300);
      }
    }
  };

  const handlePointerUp = () => {
    dragStartY.current = null;
  };

  return (
    <SceneContextShield>
      <Canvas
        dpr={[1, 1.5]}
        frameloop="demand"
        gl={{ localClippingEnabled: true }}
        style={{ 
          position: 'absolute', 
          top: 0, 
          left: 150,  // offset so turbine center aligns with wrapper's x=150 (the viewport edge)
          width: '400px', 
          height: '500px',
          pointerEvents: 'auto',
          touchAction: 'none'
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        <OrthographicCamera 
          makeDefault 
          position={[0, 0, 100]} 
          zoom={1}
          left={0} 
          right={400} 
          top={250} 
          bottom={-250} 
        />
        <TurbineScene activeIndex={activeIndex} onChange={onChange} />
      </Canvas>
    </SceneContextShield>
  );
});

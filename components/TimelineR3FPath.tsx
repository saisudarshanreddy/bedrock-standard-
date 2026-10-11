'use client';

import React, { useLayoutEffect, useMemo } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';

const POINTS = [
  new THREE.Vector3(-320, -300, -20000),
  new THREE.Vector3(320, -300, -30000),
  new THREE.Vector3(-320, -300, -40000),
  new THREE.Vector3(320, -300, -50000),
  new THREE.Vector3(-320, -300, -60000),
  new THREE.Vector3(320, -300, -70000),
  new THREE.Vector3(320, -300, -73000),
];

function CameraSync() {
  const { camera, size } = useThree();
  
  useLayoutEffect(() => {
    // Match CSS perspective: 1500px exactly as defined in globals.css .pov-viewport
    const perspective = 1500;
    const fov = (2 * Math.atan(size.height / (2 * perspective)) * 180) / Math.PI;
    const pCam = camera as THREE.PerspectiveCamera;
    pCam.fov = fov;
    pCam.far = 150000;
    pCam.position.set(0, 0, 0);
    pCam.updateProjectionMatrix();
  }, [size, camera]);

  return null;
}

function GlowingRoute({ zPos }: { zPos: number }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3(POINTS, false, 'catmullrom', 1.0), []);
  const routePoints = useMemo(() => curve.getPoints(240), [curve]);
  const routeColors = useMemo(() => routePoints.map((_, index) => (
    new THREE.Color('#8b7bcc').lerp(new THREE.Color('#b2a5ff'), index / Math.max(1, routePoints.length - 1))
  )), [routePoints]);

  // Reveal the complete route over the six card positions, including card six.
  const visiblePointCount = Math.max(2, Math.min(
    routePoints.length,
    Math.ceil(((zPos - 12000) / 58000) * (routePoints.length - 1)) + 1
  ));
  const visiblePoints = routePoints.slice(0, visiblePointCount);
  const visibleColors = routeColors.slice(0, visiblePointCount);

  return (
    <group position={[0, 0, zPos]} visible={zPos > 12000}>
      <Line
        points={routePoints}
        color="#614fd9"
        lineWidth={8}
        transparent
        opacity={0.2}
        depthWrite={false}
        frustumCulled={true}
      />
      <Line
        points={visiblePoints}
        vertexColors={visibleColors}
        lineWidth={5}
        transparent
        opacity={1}
        depthWrite={false}
        frustumCulled={true}
      />
    </group>
  );
}

export default function TimelineR3FPath({ zPos }: { zPos: number }) {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
      <Canvas dpr={[1, 1.5]}>
        <CameraSync />
        <GlowingRoute zPos={zPos} />
      </Canvas>
    </div>
  );
}

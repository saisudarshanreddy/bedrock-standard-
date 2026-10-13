'use client';

/**
 * StoneSlab3D — renders stone board.glb with its baked PBR textures.
 *
 * GLTFLoader parses the binary chunk and creates
 * fully-populated MeshStandardMaterials automatically.
 * We only need to: clone (for independent instances) + enable shadows.
 */

import React, { useRef, useMemo, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF, Text } from '@react-three/drei';
import { SkeletonUtils } from 'three-stdlib';
import * as THREE from 'three';

const GLB_URL = '/stone_board_draco.glb';
useGLTF.preload(GLB_URL);

export interface StoneSlab3DProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number] | number;
  number?: string;
  title?: string;
  description?: string;
  iconType?: string;
}

export default function StoneSlab3D({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  number,
  title,
  description,
  iconType,
}: StoneSlab3DProps) {
  const { scene } = useGLTF(GLB_URL);
  const groupRef = useRef<THREE.Group>(null);
  const [inViewport, setInViewport] = useState(false);
  const inViewportRef = useRef(false);
  const invalidate = useThree((s) => s.invalidate);

  // Frustum check against the proxy mesh. Done here instead of drei's useIntersect,
  // which misreads visibility under frameloop="demand" while other canvases keep
  // the global render loop running.
  const intersectRef = useRef<THREE.Mesh>(null);
  const frustum = useMemo(() => new THREE.Frustum(), []);
  const projScreen = useMemo(() => new THREE.Matrix4(), []);

  // Track drag state
  const isDragging = useRef(false);
  const previousMousePosition = useRef({ x: 0, y: 0 });
  const targetRotation = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const proxy = intersectRef.current;
    if (proxy) {
      state.camera.updateMatrixWorld();
      projScreen.multiplyMatrices(state.camera.projectionMatrix, state.camera.matrixWorldInverse);
      frustum.setFromProjectionMatrix(projScreen);
      proxy.updateWorldMatrix(true, false);
      const visible = frustum.intersectsObject(proxy);
      if (visible !== inViewportRef.current) {
        inViewportRef.current = visible;
        setInViewport(visible);
      }
    }

    if (!inViewport || !groupRef.current) return;

    if (!isDragging.current) {
      // Lerp back to original rotation smoothly when not dragging.
      // Delta is capped because on-demand frames report the whole idle gap as delta.
      const t = Math.min(delta, 1 / 30) * 5;
      targetRotation.current.x = THREE.MathUtils.lerp(targetRotation.current.x, 0, t);
      targetRotation.current.y = THREE.MathUtils.lerp(targetRotation.current.y, 0, t);

      // Keep requesting frames until the slab is back at rest
      if (Math.abs(targetRotation.current.x) < 1e-4 && Math.abs(targetRotation.current.y) < 1e-4) {
        targetRotation.current.x = 0;
        targetRotation.current.y = 0;
      } else {
        invalidate();
      }
    }

    // Apply rotation
    groupRef.current.rotation.x = targetRotation.current.x;
    groupRef.current.rotation.y = targetRotation.current.y;
    groupRef.current.rotation.z = 0;
    groupRef.current.position.y = 0;
  });

  const cloned = useMemo(() => {
    // SkeletonUtils.clone creates independent material instances per slab
    const c = SkeletonUtils.clone(scene) as THREE.Group;

    c.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh) return;

      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.frustumCulled = true; // Apply strict frustum culling to all 3D models

      const touch = (mat: THREE.Material) => {
        if (!(mat instanceof THREE.MeshStandardMaterial)) return;

        if (mat.map) {
          mat.map.colorSpace = THREE.SRGBColorSpace;
          mat.map.needsUpdate = true;
        }

        mat.envMapIntensity = 1.2;

        if (mat.name.includes('STONE') || mat.name.includes('TAUPE')) {
          mat.normalScale = new THREE.Vector2(2.5, 2.5);
        }

        mat.roughness = 0.9;
        mat.metalness = 0.1;
        mat.needsUpdate = true;
      };

      if (Array.isArray(mesh.material)) mesh.material.forEach(touch);
      else touch(mesh.material as THREE.Material);
    });

    return c;
  }, [scene]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <group ref={groupRef} dispose={null}>

        {/* Invisible dummy proxy mesh for the viewport check (has same approximate bounds as the slab) */}
        {/* Also the drag hit area, so it stays visible (colorWrite off) rather than visible={false} */}
        <mesh 
          ref={intersectRef}
          onPointerDown={(e) => {
            e.stopPropagation();
            (e.target as HTMLElement).setPointerCapture(e.pointerId);
            isDragging.current = true;
            previousMousePosition.current = { x: e.clientX, y: e.clientY };
            document.body.style.cursor = 'grabbing';
          }}
          onPointerUp={(e) => {
            (e.target as HTMLElement).releasePointerCapture(e.pointerId);
            isDragging.current = false;
            document.body.style.cursor = 'grab';
            invalidate(); // start the spring-back
          }}
          onPointerMove={(e) => {
            if (isDragging.current) {
              const deltaX = e.clientX - previousMousePosition.current.x;
              const deltaY = e.clientY - previousMousePosition.current.y;
              
              targetRotation.current.y += deltaX * 0.01;
              targetRotation.current.x += deltaY * 0.01;
              
              previousMousePosition.current = { x: e.clientX, y: e.clientY };
              invalidate();
            }
          }}
          onPointerOver={() => {
            if (!isDragging.current) document.body.style.cursor = 'grab';
          }}
          onPointerOut={() => {
            if (!isDragging.current) document.body.style.cursor = 'auto';
          }}
        >
          <boxGeometry args={[220, 320, 40]} />
          <meshBasicMaterial colorWrite={false} depthWrite={false} transparent opacity={0} />
        </mesh>

        {/* Only mount and render the heavy geometries when inside the viewport! */}
        {inViewport && (
          <>
            <primitive object={cloned} />

            {/* Text Overlay */}
            <group position={[0.5, 0, 18.3]}>
              {number && (
                <Text
                  position={[-3, -35, 0]}
                  fontSize={32}
                  fontWeight={600}
                  color="#1c1a18"
                  anchorX="center"
                  anchorY="middle"
                >
                  {number}
                </Text>
              )}

              {title && (
                <Text
                  position={[0, -85, 0]}
                  fontSize={16}
                  fontWeight={600}
                  color="#1c1a18"
                  letterSpacing={0.08}
                  anchorX="center"
                  anchorY="middle"
                >
                  {title}
                </Text>
              )}

              {/* Custom Icons (Huge & Bolder) */}
              {iconType === 'compass' && (
                <group position={[0, -130, 0]}>
                  <mesh>
                    <ringGeometry args={[18, 20.5, 64]} />
                    <meshBasicMaterial color="#1c1a18" toneMapped={false} />
                  </mesh>
                  <group rotation={[0, 0, -Math.PI / 6]}>
                    <mesh position={[0, 7.5, 0]}>
                      <coneGeometry args={[4.5, 15, 4]} />
                      <meshBasicMaterial color="#1c1a18" toneMapped={false} />
                    </mesh>
                    <mesh position={[0, -7.5, 0]} rotation={[0, 0, Math.PI]}>
                      <coneGeometry args={[4.5, 15, 4]} />
                      <meshBasicMaterial color="#1c1a18" toneMapped={false} />
                    </mesh>
                  </group>
                </group>
              )}

              {iconType === 'cube' && (
                <group position={[0, -130, 0]}>
                  {/* Isometric cube: 9 visible edges, scaled up and bolded */}
                  {/* Top face — 4 edges */}
                  <mesh position={[-8.66, 15, 0]} rotation={[0, 0, -Math.PI / 3]}><planeGeometry args={[2.0, 21]} /><meshBasicMaterial color="#1c1a18" toneMapped={false} /></mesh>
                  <mesh position={[8.66, 15, 0]} rotation={[0, 0, Math.PI / 3]}><planeGeometry args={[2.0, 21]} /><meshBasicMaterial color="#1c1a18" toneMapped={false} /></mesh>
                  <mesh position={[-8.66, 5, 0]} rotation={[0, 0, Math.PI / 3]}><planeGeometry args={[2.0, 21]} /><meshBasicMaterial color="#1c1a18" toneMapped={false} /></mesh>
                  <mesh position={[8.66, 5, 0]} rotation={[0, 0, -Math.PI / 3]}><planeGeometry args={[2.0, 21]} /><meshBasicMaterial color="#1c1a18" toneMapped={false} /></mesh>
                  {/* 3 vertical edges */}
                  <mesh position={[-17.32, 0, 0]}><planeGeometry args={[2.0, 21]} /><meshBasicMaterial color="#1c1a18" toneMapped={false} /></mesh>
                  <mesh position={[17.32, 0, 0]}><planeGeometry args={[2.0, 21]} /><meshBasicMaterial color="#1c1a18" toneMapped={false} /></mesh>
                  <mesh position={[0, -10, 0]}><planeGeometry args={[2.0, 21]} /><meshBasicMaterial color="#1c1a18" toneMapped={false} /></mesh>
                  {/* Bottom face — 2 edges */}
                  <mesh position={[-8.66, -15, 0]} rotation={[0, 0, Math.PI / 3]}><planeGeometry args={[2.0, 21]} /><meshBasicMaterial color="#1c1a18" toneMapped={false} /></mesh>
                  <mesh position={[8.66, -15, 0]} rotation={[0, 0, -Math.PI / 3]}><planeGeometry args={[2.0, 21]} /><meshBasicMaterial color="#1c1a18" toneMapped={false} /></mesh>
                </group>
              )}

              {iconType === 'venn' && (
                <group position={[0, -130, 0]}>
                  {/* 4 Intersecting Circles (2x2 Grid) */}
                  <mesh position={[-6, 6, 0]}>
                    <ringGeometry args={[11, 13, 64]} />
                    <meshBasicMaterial color="#1c1a18" toneMapped={false} />
                  </mesh>
                  <mesh position={[6, 6, 0]}>
                    <ringGeometry args={[11, 13, 64]} />
                    <meshBasicMaterial color="#1c1a18" toneMapped={false} />
                  </mesh>
                  <mesh position={[-6, -6, 0]}>
                    <ringGeometry args={[11, 13, 64]} />
                    <meshBasicMaterial color="#1c1a18" toneMapped={false} />
                  </mesh>
                  <mesh position={[6, -6, 0]}>
                    <ringGeometry args={[11, 13, 64]} />
                    <meshBasicMaterial color="#1c1a18" toneMapped={false} />
                  </mesh>
                </group>
              )}

              {iconType === 'arrow' && (
                <group position={[0, -130, 0]}>
                  {/* Box Outline */}
                  <mesh position={[0, 17, 0]}><planeGeometry args={[34, 2.5]} /><meshBasicMaterial color="#1c1a18" toneMapped={false} /></mesh>
                  <mesh position={[0, -17, 0]}><planeGeometry args={[34, 2.5]} /><meshBasicMaterial color="#1c1a18" toneMapped={false} /></mesh>
                  <mesh position={[-17, 0, 0]}><planeGeometry args={[2.5, 36.5]} /><meshBasicMaterial color="#1c1a18" toneMapped={false} /></mesh>
                  <mesh position={[17, 0, 0]}><planeGeometry args={[2.5, 36.5]} /><meshBasicMaterial color="#1c1a18" toneMapped={false} /></mesh>

                  {/* Arrow Stem */}
                  <mesh position={[0, 0, 0]} rotation={[0, 0, -Math.PI / 4]}>
                    <planeGeometry args={[2.5, 25]} />
                    <meshBasicMaterial color="#1c1a18" toneMapped={false} />
                  </mesh>
                  {/* Arrow Head */}
                  <mesh position={[4.5, 10.5, 0]}>
                    <planeGeometry args={[12.5, 2.5]} />
                    <meshBasicMaterial color="#1c1a18" toneMapped={false} />
                  </mesh>
                  <mesh position={[10.5, 4.5, 0]}>
                    <planeGeometry args={[2.5, 12.5]} />
                    <meshBasicMaterial color="#1c1a18" toneMapped={false} />
                  </mesh>
                </group>
              )}

              {description && (
                <Text
                  position={[0, -175, 0]}
                  fontSize={9}
                  fontWeight="bold"
                  color="#1c1a18"
                  maxWidth={110}
                  textAlign="center"
                  lineHeight={1.4}
                  anchorX="center"
                  anchorY="middle"
                >
                  {description}
                </Text>
              )}
            </group>
          </>
        )}
      </group>
    </group>
  );
}
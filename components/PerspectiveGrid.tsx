'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useScroll, useAnimationFrame } from 'framer-motion';

const PerspectiveGrid: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollY } = useScroll();
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    // Force scroll to top on reload
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
    setDimensions({ width: window.innerWidth, height: window.innerHeight });

    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const lastDimensionsRef = useRef({ width: 0, height: 0, dpr: 0 });
  const lastScrollYRef = useRef<number>(-99999);

  useAnimationFrame(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const { width, height } = dimensions;
    if (width === 0 || height === 0) return;

    // Cap DPR to 2 to prevent excessive framebuffer allocation on 60fps/mobile devices
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const isMobile = width <= 960;
    const currentScroll = scrollY.get();

    const dimensionsChanged =
      lastDimensionsRef.current.width !== width ||
      lastDimensionsRef.current.height !== height ||
      lastDimensionsRef.current.dpr !== dpr;

    // On mobile, the graph paper background is static. Render once per resize.
    if (isMobile) {
      if (!dimensionsChanged) return;
    } else {
      // On desktop, only redraw when scroll position or viewport dimensions change.
      const scrollChanged = Math.abs(currentScroll - lastScrollYRef.current) > 0.05;
      if (!dimensionsChanged && !scrollChanged) return;
    }

    lastDimensionsRef.current = { width, height, dpr };
    lastScrollYRef.current = currentScroll;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    if (isMobile) {
      // Flat graph paper grid for phone version
      const squareSize = 58;

      // Clean flat grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += squareSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y <= height; y += squareSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Plus '+' markers at periodic intersections like blueprint graph paper
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 1;
      const crossSize = 4;
      const plusPositions = [
        { col: 4, row: 2 },
        { col: 5, row: 8 },
        { col: 1, row: 12 },
        { col: 4, row: 14 },
      ];
      plusPositions.forEach(({ col, row }) => {
        const px = col * squareSize;
        const py = row * squareSize;
        if (px < width && py < height) {
          ctx.beginPath();
          ctx.moveTo(px - crossSize, py);
          ctx.lineTo(px + crossSize, py);
          ctx.moveTo(px, py - crossSize);
          ctx.lineTo(px, py + crossSize);
          ctx.stroke();
        }
      });

      // Accent purple outline boxes
      const b1x = 4 * squareSize;
      const b1y = 2 * squareSize;
      ctx.strokeStyle = 'rgba(163, 144, 228, 0.35)';
      ctx.fillStyle = 'rgba(163, 144, 228, 0.04)';
      ctx.lineWidth = 1.2;
      ctx.fillRect(b1x, b1y, squareSize, squareSize);
      ctx.strokeRect(b1x, b1y, squareSize, squareSize);

      const b2x = 1 * squareSize;
      const b2y = 9 * squareSize;
      ctx.strokeStyle = 'rgba(163, 144, 228, 0.3)';
      ctx.fillStyle = 'rgba(163, 144, 228, 0.03)';
      ctx.fillRect(b2x, b2y, squareSize, squareSize);
      ctx.strokeRect(b2x, b2y, squareSize, squareSize);

      ctx.restore();
      return;
    }

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // --- Fixed 3D Perspective (Exact Hero Section Angle & Height) ---
      const cx = width / 2;

      // Horizon locked at exactly 58% down the screen, perfectly constant
      const horizon = height * 0.58;

      // Perspective parameters — ~30mm lens, 60° FOV, fixed focal length & camera height
      const focalLength = Math.max(width, height) * 0.85;
      const cameraHeight = height * 0.25;

      // Size of grid square
      const gridSize = focalLength * 0.195;

      // Distance parameters
      const zNear = focalLength * 0.1;
      const zFar = focalLength * 6.5;
      const maxX = width * 2.2;

      // Oasis Effect: Hyperspeed forward movement linked to scroll.
      // We don't change FOV (which distorts squares into rectangles).
      // We physically accelerate the camera deeply forward into the grid.
      const zScrollOffset = (scrollY.get() * 0.56) % gridSize;

      // 3D to 2D projection with zero elevation change
      const project = (x: number, z: number) => {
        const scale = focalLength / Math.max(z, 0.1);
        return {
          x: cx + x * scale,
          y: horizon + cameraHeight * scale,
        };
      };


      // --- Draw Grid (Vertical & Horizontal combined for perfect welding) ---
      const startX = Math.floor(-maxX / gridSize) * gridSize;
      const endX = Math.ceil(maxX / gridSize) * gridSize;

      ctx.beginPath();

      // Vertical lines
      for (let x = startX; x <= endX; x += gridSize) {
        const pNear = project(x, zNear);
        const pFar = project(x, zFar);
        ctx.moveTo(pNear.x, pNear.y);
        ctx.lineTo(pFar.x, pFar.y);
      }

      // Horizontal lines
      const firstZ = Math.floor(zNear / gridSize) * gridSize;
      for (let baseZ = firstZ; baseZ <= zFar + gridSize; baseZ += gridSize) {
        let z = baseZ - zScrollOffset;
        if (z < zNear) z += gridSize;
        if (z > zFar) continue;

        const pLeft = project(-maxX, z);
        const pRight = project(maxX, z);
        ctx.moveTo(pLeft.x, pLeft.y);
        ctx.lineTo(pRight.x, pRight.y);
      }

      // Stroke everything solidly with exactly the same thickness, adding a subtle glow
      ctx.strokeStyle = '#8c919b';
      ctx.lineWidth = 2.2;
      ctx.shadowColor = 'rgba(140, 145, 155, 0.8)';
      ctx.shadowBlur = 15;
      ctx.stroke();

      // Reset shadows for masking
      ctx.shadowBlur = 0;

      // --- Apply Vignette / Fades using Composite Masking ---
      ctx.globalCompositeOperation = 'destination-in';
      
      // 1. Depth Fade (Y axis to horizon)
      const yMask = ctx.createLinearGradient(0, height, 0, horizon);
      yMask.addColorStop(0, 'rgba(0,0,0,0.85)');
      yMask.addColorStop(0.6, 'rgba(0,0,0,0.3)');
      yMask.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = yMask;
      ctx.fillRect(0, 0, width, height);

      // 2. Side Fade (X axis to edges)
      const xMask = ctx.createLinearGradient(0, 0, width, 0);
      xMask.addColorStop(0, 'rgba(0,0,0,0)');
      xMask.addColorStop(0.2, 'rgba(0,0,0,1)');
      xMask.addColorStop(0.8, 'rgba(0,0,0,1)');
      xMask.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = xMask;
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = 'source-over';

      ctx.restore();
  });

  return (
    <div className="grid-background" aria-hidden="true">
      <canvas ref={canvasRef} className="grid-background__canvas" />
    </div>
  );
};

export default PerspectiveGrid;


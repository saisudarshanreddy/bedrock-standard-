'use client';

import React, { useEffect, useState, createContext, useContext } from 'react';

interface DeviceFpsContextValue {
  fps: number;
  frameTime: number;
  isHighRefresh: boolean;
}

const DeviceFpsContext = createContext<DeviceFpsContextValue>({
  fps: 60,
  frameTime: 16.67,
  isHighRefresh: false,
});

export function useDeviceFps() {
  return useContext(DeviceFpsContext);
}

export default function DeviceFpsManager() {
  const [fpsState, setFpsState] = useState<DeviceFpsContextValue>({
    fps: 60,
    frameTime: 16.67,
    isHighRefresh: false,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let frames = 0;
    let startTime = performance.now();
    const sampleLimit = 25;
    let animationFrameId: number;

    const measureRefreshRate = (now: number) => {
      frames++;
      if (frames < sampleLimit) {
        animationFrameId = requestAnimationFrame(measureRefreshRate);
      } else {
        const elapsed = now - startTime;
        const measured = Math.round((frames * 1000) / elapsed);

        // Quantize to common display refresh standards
        let targetFps = 60;
        if (measured >= 135) targetFps = 144;
        else if (measured >= 105) targetFps = 120;
        else if (measured >= 80) targetFps = 90;
        else if (measured >= 68) targetFps = 75;
        else targetFps = 60;

        const frameDuration = Number((1000 / targetFps).toFixed(2));
        const isHigh = targetFps > 60;

        // Apply dynamically to document root for CSS & system awareness
        document.documentElement.dataset.deviceFps = String(targetFps);
        document.documentElement.style.setProperty('--device-fps', `${targetFps}`);
        document.documentElement.style.setProperty('--frame-time', `${frameDuration}ms`);

        // Global flag for any WebGL or animation context
        (window as unknown as { __BEDROCK_DEVICE_FPS__?: number }).__BEDROCK_DEVICE_FPS__ = targetFps;

        setFpsState({
          fps: targetFps,
          frameTime: frameDuration,
          isHighRefresh: isHigh,
        });
      }
    };

    animationFrameId = requestAnimationFrame((timestamp) => {
      startTime = timestamp;
      animationFrameId = requestAnimationFrame(measureRefreshRate);
    });

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return null;
}

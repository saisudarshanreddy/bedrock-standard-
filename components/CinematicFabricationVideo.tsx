'use client';

import React, { useRef, useEffect, useContext } from 'react';
import { MilestoneContext } from './PovMilestone';

export default function CinematicFabricationVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { inFrustum } = useContext(MilestoneContext);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (inFrustum) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Playback was prevented or interrupted
        });
      }
    } else {
      video.pause();
    }
  }, [inFrustum]);

  return (
    <div
      style={{
        width: '90vw',
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <h2
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          fontWeight: 800,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: 'white',
          margin: '0 0 30px 0',
          textAlign: 'center',
        }}
      >
        Cinematic Fabrication
      </h2>
      <video
        ref={videoRef}
        src="/assets/jew_vids/jew%20video.webm"
        preload="metadata"
        loop
        muted
        playsInline
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          borderRadius: '0',
          border: '4px solid white',
        }}
      />
    </div>
  );
}

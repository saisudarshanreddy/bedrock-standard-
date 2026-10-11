'use client';

import React, { useState, useEffect } from 'react';
import { useProgress } from '@react-three/drei';
import { usePathname } from 'next/navigation';
import PerspectiveGrid from './PerspectiveGrid';

export default function GlobalLoader() {
  const { progress, loaded, total } = useProgress();
  const pathname = usePathname();
  const [displayProgress, setDisplayProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isHiding, setIsHiding] = useState(false);

  useEffect(() => {
    // Hide static overlay from layout.tsx if it somehow exists
    const overlay = document.getElementById('global-loader-overlay');
    if (overlay) {
      overlay.style.display = 'none';
    }
  }, []);

  useEffect(() => {
    const isOtherPage = pathname !== '/';
    if (isOtherPage) {
      setDisplayProgress(100);
      setIsVisible(false);
      return;
    }

    let isDocReady = document.readyState === 'complete';
    const handleLoad = () => { isDocReady = true; };
    if (!isDocReady) {
      window.addEventListener('load', handleLoad);
    }

    // Interval to smoothly increment progress towards the actual loaded state
    const interval = setInterval(() => {
      setDisplayProgress((prev) => {
        // Calculate true progress
        let target = 0;
        const threeProgress = total > 0 ? (loaded / total) * 100 : progress;
        
        if (isDocReady && (total === 0 || loaded === total)) {
          // If everything is fully loaded, target is 100
          target = 100;
        } else {
          // Combine Document Ready (20%) + 3D Models (80%)
          target = (isDocReady ? 20 : 0) + (threeProgress * 0.8);
          // Never let it reach 100 organically unless conditions are met
          target = Math.min(target, 99); 
        }

        // Smooth organic catch-up to the target
        const increment = Math.max(1, (target - prev) * 0.15);
        const next = prev + increment;
        
        if (next >= 99.5 && target === 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsHiding(true);
            if (typeof window !== 'undefined' && window.innerWidth <= 960) {
              window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            }
            setTimeout(() => setIsVisible(false), 1800);
          }, 400);
          return 100;
        }
        
        return next > prev ? next : prev;
      });
    }, 50);

    // Fallback after 10s to prevent getting stuck
    const fallback = setTimeout(() => {
      clearInterval(interval);
      setDisplayProgress(100);
      setTimeout(() => {
        setIsHiding(true);
        if (typeof window !== 'undefined' && window.innerWidth <= 960) {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
        setTimeout(() => setIsVisible(false), 1800);
      }, 400);
    }, 10000);

    return () => {
      window.removeEventListener('load', handleLoad);
      clearInterval(interval);
      clearTimeout(fallback);
    };
  }, [progress, loaded, total, pathname]);

  if (!isVisible) return null;

  const totalSegments = 80;
  const activeSegments = Math.floor((displayProgress / 100) * totalSegments);

  return (
    <div 
      style={{
        ...styles.container,
        transform: isHiding ? 'translateY(-100vh)' : 'translateY(0)',
      }}
    >
      {/* Grid background behind the logo (desktop only to prevent duplicate sliding grid on mobile) */}
      <div className="desktop-loader-grid" style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <PerspectiveGrid />
      </div>
      
      <div style={styles.logoContainer}>
         <img src="/assets/bedrock standard logo.webp" alt="Bedrock Standard" style={{ width: '400px', height: 'auto', zIndex: 1, position: 'relative' }} />
      </div>
      
      <div style={styles.preloaderWrapper}>
        <div style={styles.segmentsContainer}>
          {Array.from({ length: totalSegments }).map((_, index) => {
            const isActive = index < activeSegments;
            return (
              <div
                key={index}
                style={{
                  ...styles.segment,
                  backgroundColor: isActive ? '#C084FC' : '#1F152E',
                  boxShadow: isActive ? '0 0 4px #C084FC, 0 0 8px #C084FC' : 'none',
                  zIndex: 1,
                  position: 'relative',
                }}
              />
            );
          })}
        </div>
        <div style={styles.percentage}>
          {Math.round(displayProgress)}%
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    position: 'fixed' as const,
    inset: 0,
    zIndex: 99999,
    backgroundColor: '#0a0a0a',
    display: 'flex',
    flexDirection: 'column' as const,
    fontFamily: 'monospace, sans-serif',
    margin: 0,
    padding: 0,
    overflow: 'hidden',
    transition: 'transform 1.8s cubic-bezier(0.76, 0, 0.24, 1)',
    transformOrigin: 'top',
  },
  logoContainer: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  preloaderWrapper: {
    width: '100%',
    padding: '12px 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxSizing: 'border-box' as const,
    marginBottom: '20px',
  },
  segmentsContainer: {
    display: 'flex',
    flex: 1,
    gap: '3px',
    marginRight: '20px',
  },
  segment: {
    flex: 1,
    height: '24px',
    borderRadius: '1px',
    transition: 'background-color 0.1s ease, box-shadow 0.1s ease',
  },
  percentage: {
    color: '#ffffff',
    fontSize: '13px',
    fontWeight: 'bold',
    minWidth: '40px',
    textAlign: 'right' as const,
    zIndex: 1,
    position: 'relative' as const,
  }
};

import React, { useState, useEffect } from 'react';

const SegmentedPreloader = () => {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Simulate loading progress
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        // Randomize the loading jumps to make it look organic
        const increment = Math.floor(Math.random() * 5) + 1;
        const newProgress = oldProgress + increment;

        if (newProgress >= 100) {
          clearInterval(timer);
          // Small delay before unmounting the preloader to show 100%
          setTimeout(() => setIsLoaded(true), 400); 
          return 100;
        }
        return newProgress;
      });
    }, 80);

    return () => clearInterval(timer);
  }, []);

  // Render main content once loading is complete
  if (isLoaded) {
    return (
      <div style={styles.mainContent}>
        <h1>Website Content Loaded</h1>
      </div>
    );
  }

  // Adjust totalSegments based on how dense you want the blocks to look
  const totalSegments = 80; 
  const activeSegments = Math.floor((progress / 100) * totalSegments);

  return (
    <div style={styles.container}>
      <div style={styles.preloaderWrapper}>
        <div style={styles.segmentsContainer}>
          {Array.from({ length: totalSegments }).map((_, index) => {
            const isActive = index < activeSegments;
            return (
              <div
                key={index}
                style={{
                  ...styles.segment,
                  // Lavender color for active, very dark muted lavender for inactive
                  backgroundColor: isActive ? '#C084FC' : '#1F152E', 
                  // Neon glow effect matching the video's aesthetic
                  boxShadow: isActive ? '0 0 4px #C084FC, 0 0 8px #C084FC' : 'none',
                }}
              />
            );
          })}
        </div>
        <div style={styles.percentage}>
          {progress}%
        </div>
      </div>
    </div>
  );
};

// Inline styles for quick implementation without external CSS files
const styles = {
  container: {
    width: '100vw',
    height: '100vh',
    backgroundColor: '#050505',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: 'monospace, sans-serif',
    margin: 0,
    padding: 0,
    overflow: 'hidden',
  },
  preloaderWrapper: {
    width: '100%',
    padding: '12px 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxSizing: 'border-box',
  },
  segmentsContainer: {
    display: 'flex',
    flex: 1,
    gap: '3px', // Spacing between the individual segments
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
    textAlign: 'right',
  },
  mainContent: {
    display: 'flex',
    height: '100vh',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0a0a0a',
    color: 'white',
    fontFamily: 'sans-serif',
  }
};

export default SegmentedPreloader;
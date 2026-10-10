'use client';

import React, { useState } from 'react';
import PovTitleOverlay from './PovTitleOverlay';

const Contact: React.FC = () => {
  const [website, setWebsite] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [review, setReview] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = website.trim();
    if (!url) return;
    
    const formattedUrl = url.startsWith('http://') || url.startsWith('https://') 
      ? url 
      : `https://${url}`;

    setLoading(true);
    setError('');
    setReview('');
    setSubmitted(true);

    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: formattedUrl }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to audit website");
      }

      setReview(data.review);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <section className="audit-section" id="contact">
      <div className="audit-content">
        <PovTitleOverlay>
          <div>
            {/* Section label */}
            <div className="audit-label">03 / AUDIT</div>

            {/* Main heading */}
            <h2 className="audit-heading">
              Begin With a <span className="audit-heading-accent">Diagnosis</span>.
            </h2>

            {/* Subtitle */}
            <p className="audit-subtitle">See what we see.</p>
          </div>
        </PovTitleOverlay>

        {/* SVG filter for liquid glass warping */}
        <svg width="0" height="0" style={{ position: 'absolute' }}>
          <defs>
            <filter id="liquid-glass-warp" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.015 0.015"
                numOctaves={3}
                seed={2}
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale={18}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
            <filter id="glass-refract" x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence
                type="turbulence"
                baseFrequency="0.02 0.03"
                numOctaves={2}
                seed={5}
                result="warp"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="warp"
                scale={8}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>

        {/* Input bar with liquid glass */}
        <div className="audit-glass-container">
          {/* Warped backdrop layer */}
          <div className="audit-glass-warp-layer" aria-hidden="true" />
          {/* Glass shine overlay */}
          <div className="audit-glass-shine" aria-hidden="true" />
          <form className="audit-input-bar" onSubmit={handleSubmit}>
            <div className="audit-input-wrapper">
              <span className="audit-link-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
              </span>
              <input
                type="text"
                className="audit-input"
                placeholder="Enter your website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                id="website-input"
              />
            </div>
            <button type="submit" className="audit-analyze-btn" id="analyze-btn">
              {submitted ? (
                <span className="audit-btn-text">SUBMITTED ✓</span>
              ) : (
                <>
                  <span className="audit-btn-text">ANALYZE</span>
                  <span className="audit-btn-arrow">↗</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Trust badges */}
        <div className="audit-trust">
          <span>Free</span>
          <span className="audit-trust-dot">·</span>
          <span>No commitment</span>
          <span className="audit-trust-dot">·</span>
          <span>Strategic review</span>
        </div>

        {/* Results area */}
        {(loading || error || review) && (
          <div style={{ marginTop: '3rem', textAlign: 'left', maxWidth: '800px', marginLeft: 'auto', marginRight: 'auto', backgroundColor: '#0a0a0a', padding: '2rem', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.1)' }}>
            {loading && (
              <div style={{ color: '#8B7BCC', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                <div style={{ width: '16px', height: '16px', border: '2px solid rgba(139, 123, 204, 0.3)', borderTopColor: '#8B7BCC', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                Analyzing website... Please wait.
              </div>
            )}
            
            {error && (
              <div style={{ color: '#ff6b6b', backgroundColor: 'rgba(255, 107, 107, 0.1)', padding: '1rem', borderRadius: '0.5rem', border: '1px solid rgba(255, 107, 107, 0.2)' }}>
                <strong>Error:</strong> {error}
              </div>
            )}
            
            {review && !loading && (
              <div style={{ animation: 'fadeInUp 0.5s ease-out forwards' }}>
                <h3 style={{ color: '#fff', fontSize: '1.5rem', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>Audit Report</h3>
                <div style={{ color: '#c4c8d0', whiteSpace: 'pre-wrap', lineHeight: '1.7', fontSize: '0.95rem' }}>
                  {review}
                </div>
              </div>
            )}
            <style>{`
              @keyframes spin { 100% { transform: rotate(360deg); } }
              @keyframes fadeInUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
            `}</style>
          </div>
        )}
      </div>

    </section>
  );
};

export default Contact;

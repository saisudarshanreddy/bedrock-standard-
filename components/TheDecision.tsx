'use client';

import React, { useState, useRef, useEffect, useContext } from 'react';
import PovTitleOverlay from './PovTitleOverlay';
import { PovContext } from './PovWorld';
import { MilestoneContext } from './PovMilestone';

const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);



export default function TheDecision() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({ name: '', company: '', phone: '', problem: '' });
  const [isSent, setIsSent] = useState(false);
  const [dialedNumber, setDialedNumber] = useState('');
  const [currentDate, setCurrentDate] = useState('');

  const bottomRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const povContext = useContext(PovContext);
  const milestoneContext = useContext(MilestoneContext);
  
  const zPos = povContext?.zPos || 0;
  const isMobile = povContext?.isMobile || false;
  const z = milestoneContext?.z || 0;
  
  const screenZ = z + zPos;
  
  let arrowOpacity = 0;
  if (isMobile) {
    arrowOpacity = 1;
  } else {
    // Title fades out from -3000 to -1500
    if (screenZ > -1500 && screenZ <= -500) {
      arrowOpacity = (screenZ - (-1500)) / 1000;
    } else if (screenZ > -500) {
      arrowOpacity = 1;
    }
  }

  // Fade out once the user starts typing
  if (step > 0) {
    arrowOpacity = 0;
  }

  useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString());
  }, []);

  useEffect(() => {
    // Only scroll down when the user is actively interacting (step > 0).
    // Otherwise, this triggers on mount and pulls the page down to the fax section.
    if (step > 0 && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [step]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>, nextStep: number) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (nextStep <= 3) {
        setStep(nextStep);
      }
    }
  };

  const handleSend = () => {
    setIsSent(true);
  };

  const handleNumpadClick = (num: string) => {
    // Play a tiny audio beep here if we wanted, but for now just update state
    setDialedNumber((prev) => {
      const newNumber = prev + num;
      // If we are on the phone number step, also sync it to the form input
      if (step === 2) {
        setFormData((prevForm) => ({ ...prevForm, phone: newNumber }));
      }
      return newNumber;
    });
  };

  const handleReset = () => {
    setStep(0);
    setFormData({ name: '', company: '', phone: '', problem: '' });
    setIsSent(false);
    setDialedNumber('');
    setTimeout(() => {
      if (nameInputRef.current) {
        nameInputRef.current.focus();
      }
    }, 600); // Wait for the paper animation to fall back down before focusing
  };

  if (isMobile) {
    return (
      <section className="mandate-section relative decision-section decision-mobile-section" id="the-decision">
        {/* Mobile Section Header */}
        <div className="decision-mobile-header">
          <div className="mandate-number">
            06<span className="mandate-number-dot">.</span>
          </div>
          <div className="mandate-eyebrow">The Decision</div>
          <h2 className="mandate-title commercial-title">
            SEND A FAX<span className="mandate-title-dot">.</span>
          </h2>
          <div className="structure-intro decision-intro">
            <p>Tell us where you are,</p>
            <p>where you want to go,</p>
            <p>and what stands in the way.</p>
            <hr className="decision-separator" />
            <p className="structure-highlight">A simple way to start a more meaningful conversation.</p>
          </div>
        </div>

        {/* Plain Paper Form (Matching reference screenshot without fax machine) */}
        <div className="mobile-fax-paper-card">
          {/* Paper Top Metadata Bar */}
          <div className="mobile-fax-paper-topbar">
            <div className="mobile-fax-paper-top-left">
              <span className="paper-brand">BEDROCK STANDARD</span>
              <span className="paper-date">DATE: {currentDate || '10/22/2026'}</span>
            </div>
            <div className="mobile-fax-paper-top-right">
              <span>PRIORITY: HIGH</span>
              <span>STATUS: {isSent ? 'TRANSMITTED' : 'PENDING'}</span>
            </div>
          </div>

          <div className="mobile-fax-paper-rule" />

          {/* Paper Main Heading */}
          <div className="mobile-fax-paper-heading">
            <h3 className="paper-title">BEDROCK STANDARD</h3>
            <div className="paper-subtitle-wrap">
              <span className="paper-subtitle">CLIENT INTAKE FACSIMILE</span>
            </div>
          </div>

          {/* Form Fields */}
          <form className="mobile-fax-form" onSubmit={(e) => { e.preventDefault(); handleSend(); }}>
            <div className="mobile-form-field">
              <label htmlFor="mobile-intake-name">NAME</label>
              <div className="mobile-input-box">
                <input
                  type="text"
                  id="mobile-intake-name"
                  placeholder="Enter your name..."
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  disabled={isSent}
                  required
                />
              </div>
            </div>

            <div className="mobile-form-field">
              <label htmlFor="mobile-intake-company">COMPANY</label>
              <div className="mobile-input-box">
                <input
                  type="text"
                  id="mobile-intake-company"
                  placeholder="Enter your company name..."
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  disabled={isSent}
                  required
                />
              </div>
            </div>

            <div className="mobile-form-field">
              <label htmlFor="mobile-intake-phone">PHONE NUMBER</label>
              <div className="mobile-input-box">
                <input
                  type="tel"
                  id="mobile-intake-phone"
                  placeholder="Enter your phone number..."
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  disabled={isSent}
                  required
                />
              </div>
            </div>

            <div className="mobile-form-field">
              <label htmlFor="mobile-intake-problem">DESCRIBE YOUR PROBLEM</label>
              <div className="mobile-input-box textarea-box">
                <textarea
                  id="mobile-intake-problem"
                  placeholder="Tell us what stands in the way..."
                  rows={4}
                  value={formData.problem}
                  onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
                  disabled={isSent}
                  required
                />
              </div>
            </div>

            {/* Mobile Actions */}
            <div className="mobile-fax-actions">
              {!isSent ? (
                <button type="submit" className="mobile-fax-send-btn">
                  <span>SEND TRANSMISSION</span>
                  <ArrowRight />
                </button>
              ) : (
                <button type="button" onClick={handleReset} className="mobile-fax-reset-btn">
                  <span>SEND ANOTHER FAX</span>
                </button>
              )}
            </div>
          </form>

          {/* Stamped 'RECEIVED' overlay when sent */}
          {isSent && (
            <div className="fax-sent-stamp">
              <span>RECEIVED</span>
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="mandate-section relative decision-section" id="the-decision">
      <div className="mandate-grid">
        <div className="mandate-line-vertical" style={{ left: '5%' }}></div>
        <div className="mandate-line-vertical" style={{ left: '25%' }}></div>
        <div className="mandate-line-vertical" style={{ left: '50%' }}></div>
        <div className="mandate-line-vertical" style={{ left: '75%' }}></div>
        <div className="mandate-line-horizontal" style={{ top: '25%' }}></div>
        <div className="mandate-line-horizontal" style={{ top: '75%' }}></div>
      </div>

      <div className="structure-ledger-section decision-content-row">
        <PovTitleOverlay fadeOutStart={-3000} fadeOutEnd={-1500}>
          <div className="mandate-header-row decision-header-row">
            <div className="mandate-number">
              06
              <div className="mandate-number-dot"></div>
            </div>
            <div className="mandate-eyebrow">The Decision</div>
            <h2 className="mandate-title commercial-title">
              SEND<br />A FAX<span className="mandate-title-dot">.</span>
            </h2>
            <div className="structure-intro decision-intro">
              <p>Tell us where you are,</p>
              <p>where you want to go,</p>
              <p>and what stands in the way.</p>
              <hr className="decision-separator" />
              <p className="structure-highlight">A simple way to start</p>
              <p className="structure-highlight">a more meaningful conversation.</p>
            </div>

            <button className="decision-cta">
              <span className="cta-subtitle">PREFER A DIAGNOSIS FIRST?</span>
              <div className="cta-title">
                <span>RUN THE AUDIT</span>
                <ArrowRight />
              </div>
            </button>
          </div>
        </PovTitleOverlay>

        {/* The Classic Wedge Fax Machine */}
        <div className="fax-machine-container">
          <div className="fax-machine classic-wedge">
            {/* Note pointing to the form */}
            <div 
              style={{ 
                position: 'absolute', 
                left: '-260px', 
                top: '-160px', 
                fontFamily: '"Caveat", "Kalam", var(--font-handwriting, cursive)', 
                fontSize: '2rem', 
                color: '#ffffff', 
                transform: 'rotate(-3deg)',
                zIndex: 30,
                textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
                pointerEvents: 'none',
                opacity: arrowOpacity,
                transition: 'opacity 0.2s ease-out'
              }}
            >
              <div style={{ paddingLeft: '20px', marginBottom: '-5px', lineHeight: '1.2' }}>
                <span style={{ display: 'block' }}>Fill this in.</span>
                <span style={{ display: 'block' }}>We'll take it from here.</span>
              </div>
              <svg 
                width="460" 
                height="140" 
                viewBox="0 0 460 140" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="4" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                style={{ filter: 'drop-shadow(2px 2px 3px rgba(0,0,0,0.6))' }}
              >
                {/* A graceful curve pointing down to the right */}
                <path d="M 60 10 C 170 40, 310 70, 430 110" />
                {/* Arrowhead */}
                <path d="M 430 110 L 400 113 M 430 110 L 412 86" />
              </svg>
            </div>

            {/* SVG definition for textures */}
            <svg width="0" height="0" style={{ position: 'absolute' }}>
              <defs>
                <filter id="faxPaperTexture" x="0" y="0" width="100%" height="100%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" result="noise" />
                  <feColorMatrix type="matrix" values="1 0 0 0 0  0 0.95 0 0 0  0 0.85 0 0 0  0 0 0 0.2 0" in="noise" result="coloredNoise" />
                  <feBlend in="SourceGraphic" in2="coloredNoise" mode="multiply" />
                </filter>

                <filter id="scratchedPlastic" x="0%" y="0%" width="100%" height="100%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="4" result="noise" />
                  <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0.12 0" in="noise" result="scratchNoise" />
                  <feBlend in="SourceGraphic" in2="scratchNoise" mode="multiply" />
                </filter>
              </defs>
            </svg>

            {/* Back Paper Tray */}
            <div className="fax-paper-tray textured-plastic">
              <div className="tray-lines"></div>
            </div>

            {/* Paper protruding */}
            <div className={`fax-paper-wrapper step-${step} ${isSent ? 'is-sent' : ''}`}>
              <div className="fax-paper">
                <div className="fax-paper-content">
                  <div className="fax-paper-header">
                    <div className="fax-paper-left">
                      <span style={{ fontWeight: 800, fontSize: '0.65rem', color: '#111' }}>BEDROCK STANDARD</span>
                      <span>DATE: {currentDate}</span>
                    </div>
                    <div className="fax-paper-right">
                      <span>PRIORITY: HIGH</span>
                      <span>STATUS: PENDING</span>
                    </div>
                  </div>

                  <div className="fax-paper-body">
                    <div className="paper-title-section">
                      <h2>BEDROCK STANDARD</h2>
                      <p className="paper-subtitle">CLIENT INTAKE FACSIMILE</p>
                    </div>

                    {/* Step 0: Name */}
                    <div className="form-field fade-in">
                      <label htmlFor="intake-name">NAME</label>
                      <div className={`input-group box-group ${step === 0 ? 'active' : 'completed'}`}>
                        {step === 0 && <span className="input-cursor">|</span>}
                        <input
                          ref={nameInputRef}
                          type="text"
                          id="intake-name"
                          placeholder="Type your name here... (Press Enter)"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          onKeyDown={(e) => handleKeyDown(e, 1)}
                          disabled={step > 0}
                          autoFocus
                        />
                      </div>
                    </div>

                    {/* Step 1: Company */}
                    {step >= 1 && (
                      <div className="form-field fade-in">
                        <label htmlFor="intake-company">COMPANY</label>
                        <div className={`input-group box-group ${step === 1 ? 'active' : 'completed'}`}>
                          {step === 1 && <span className="input-cursor">|</span>}
                          <input
                            type="text"
                            id="intake-company"
                            placeholder="Type your company here... (Press Enter)"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            onKeyDown={(e) => handleKeyDown(e, 2)}
                            disabled={step > 1}
                            autoFocus
                          />
                        </div>
                      </div>
                    )}

                    {/* Step 2: Phone */}
                    {step >= 2 && (
                      <div className="form-field fade-in">
                        <label htmlFor="intake-phone">PHONE NUMBER</label>
                        <div className={`input-group box-group ${step === 2 ? 'active' : 'completed'}`}>
                          {step === 2 && <span className="input-cursor">|</span>}
                          <input
                            type="text"
                            id="intake-phone"
                            placeholder="Type your number here... (Press Enter)"
                            value={formData.phone}
                            onChange={(e) => {
                              setFormData({ ...formData, phone: e.target.value });
                              setDialedNumber(e.target.value);
                            }}
                            onKeyDown={(e) => handleKeyDown(e, 3)}
                            disabled={step > 2}
                            autoFocus
                          />
                        </div>
                      </div>
                    )}

                    {/* Step 3: Problem */}
                    {step >= 3 && (
                      <div className="form-field fade-in">
                        <label htmlFor="intake-problem">DESCRIBE YOUR PROBLEM</label>
                        <div className={`input-group box-group textarea-group ${step === 3 ? 'active' : 'completed'}`}>
                          {step === 3 && <span className="input-cursor">|</span>}
                          <textarea
                            id="intake-problem"
                            placeholder="Tell us what stands in the way... (Click SEND when done)"
                            value={formData.problem}
                            onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
                            disabled={isSent}
                            rows={3}
                            autoFocus
                          />
                        </div>
                      </div>
                    )}

                    <div ref={bottomRef} style={{ height: '20px' }}></div>
                  </div>

                  {isSent && (
                    <div className="fax-sent-stamp">
                      <span>RECEIVED</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Main Angled Console */}
            <div className="fax-console textured-plastic">

              {/* Left Cradle & Handset */}
              <div className="fax-cradle">
                <div className="fax-handset textured-plastic">
                  <div className="handset-ear"></div>
                  <div className="handset-grip"></div>
                  <div className="handset-mouth"></div>
                </div>
                <svg className="fax-cord" width="100" height="400" viewBox="0 0 100 400" fill="none" stroke="#050505" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M50 0 Q10 30, 50 60 Q10 90, 50 120 Q10 150, 50 180 Q10 210, 50 240 Q10 270, 50 300 Q10 330, 50 360 Q20 380, 0 400" />
                </svg>
              </div>

              {/* Center Screen & Logo */}
              <div className="fax-center-screen">
                <div className="fax-lcd-screen">
                  <div className="lcd-text">
                    {dialedNumber.length > 0 && !isSent
                      ? dialedNumber
                      : (isSent ? 'TX COMPLETE' : (step === 3 ? 'READY TO SEND' : 'AWAITING INPUT'))}
                  </div>
                </div>
                <div className="fax-logo">BEDROCK<br /><span>STANDARD</span></div>
                <div className="fax-slogan">MAKE<br />BETTER<br />DECISIONS.</div>
              </div>

              {/* Right Control Panel */}
              <div className="fax-control-panel">
                <div className="number-pad">
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((num) => (
                    <button
                      key={num}
                      className="numpad-btn"
                      onClick={() => handleNumpadClick(num)}
                    >
                      {num}
                    </button>
                  ))}
                </div>
                <div className="action-buttons">
                  <div className="fax-btn-wrapper send-wrapper">
                    <button className="fax-btn btn-send" onClick={handleSend}>
                      SEND
                    </button>
                  </div>
                  <div className="fax-btn-wrapper">
                    <button className="fax-btn btn-reset" onClick={handleReset}>
                      RESET
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

    </section>
  );
}

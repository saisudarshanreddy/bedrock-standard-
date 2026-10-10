"use client";

import React, { useState } from 'react';

export default function LandingPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <>
      <style>{`
        .landing-container {
          min-height: 100vh;
          background-color: #050505;
          color: #e4e7ed;
          padding: 10rem 2rem 6rem;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .landing-content {
          max-width: 800px;
          width: 100%;
          margin: 0 auto;
        }
        .landing-title {
          font-family: 'Times New Roman', Times, serif;
          font-size: clamp(2.5rem, 5vw, 4.5rem);
          font-weight: 400;
          letter-spacing: 0.02em;
          line-height: 1.1;
          margin-bottom: 3rem;
          background: linear-gradient(to bottom right, #ffffff 20%, #777777 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          color: transparent;
        }
        .landing-text {
          font-family: var(--font-body);
          font-size: 1.1rem;
          color: #a0a5b0;
          line-height: 1.8;
          margin-bottom: 2rem;
        }
        .landing-cta-text {
          font-family: var(--font-body);
          font-size: 1.25rem;
          font-weight: 700;
          color: #ffffff;
          margin-top: 4rem;
          margin-bottom: 2rem;
          letter-spacing: 0.05em;
        }
        .landing-form-group {
          margin-bottom: 1.5rem;
        }
        .landing-input, .landing-textarea {
          width: 100%;
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.07) 0%, rgba(255, 255, 255, 0.01) 100%);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 4px;
          color: #ffffff;
          font-family: var(--font-body);
          font-size: 1rem;
          padding: 1rem 1.25rem;
          transition: all 0.3s ease;
          outline: none;
          box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.2);
        }
        .landing-input:focus, .landing-textarea:focus {
          border-color: var(--color-accent);
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.03) 100%);
        }
        .landing-textarea {
          resize: vertical;
          min-height: 120px;
        }
        .landing-submit {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 14px 32px;
          border: 1px solid var(--color-accent);
          background: transparent;
          font-family: var(--font-body);
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #ffffff;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          border-radius: 2px;
          margin-top: 1rem;
        }
        .landing-submit:hover {
          background: var(--color-accent);
          color: #050505;
          transform: translateY(-2px);
        }
        .landing-success {
          margin-top: 2rem;
          padding: 1rem;
          border: 1px solid var(--color-accent);
          color: var(--color-accent);
          font-family: var(--font-body);
          font-size: 0.9rem;
          text-align: center;
        }
      `}</style>

      <div className="landing-container">
        <div className="landing-content">
          <h1 className="landing-title">
            EVERY GOOD ENGAGEMENT BEGINS WITH A BETTER CONVERSATION.
          </h1>
          
          <p className="landing-text">
            At Bedrock Standard, we take the businesses we work with seriously. Every decision has consequences. Every system serves a purpose. Every engagement deserves a clear understanding of what needs to be done and why.
          </p>
          
          <p className="landing-text">
            We don't believe in recommending solutions before understanding the problem. We take the time to understand your business, examine the challenges in front of you, and identify what will make the greatest difference.
          </p>
          
          <p className="landing-text">
            If you're building something, improving something, or preparing for what comes next, tell us about it.
          </p>
          
          <div className="landing-cta-text">
            Give us the context. We'll take it from here.
          </div>
          
          <form onSubmit={handleSubmit} style={{ marginTop: '2rem' }}>
            <div className="landing-form-group">
              <input type="text" placeholder="Your Name" required className="landing-input" />
            </div>
            <div className="landing-form-group">
              <input type="email" placeholder="Your Email" required className="landing-input" />
            </div>
            <div className="landing-form-group">
              <input type="text" placeholder="Company / Project" required className="landing-input" />
            </div>
            <div className="landing-form-group">
              <textarea placeholder="The Context (What are you building or improving?)" required className="landing-textarea"></textarea>
            </div>
            
            {!submitted ? (
              <button type="submit" className="landing-submit">
                START CONVERSATION
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            ) : (
              <div className="landing-success">
                Message received. We'll be in touch shortly.
              </div>
            )}
          </form>
        </div>
      </div>
    </>
  );
}

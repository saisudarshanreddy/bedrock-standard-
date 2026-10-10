import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Under Maintenance | Bedrock Standard',
};

export default function MaintenancePage() {
  return (
    <>
      <style>{`
        .maintenance-container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background-color: #050505;
          color: #e4e7ed;
          padding: 2rem;
          text-align: center;
        }
        .maintenance-eyebrow {
          font-family: var(--font-body);
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #9095a0;
          margin-bottom: 2rem;
        }
        .maintenance-title {
          font-family: 'Times New Roman', Times, serif;
          font-size: clamp(3rem, 8vw, 6rem);
          font-weight: 400;
          letter-spacing: 0.02em;
          line-height: 1.1;
          margin-bottom: 2rem;
          color: #e4e7ed;
        }
        .maintenance-desc {
          font-family: var(--font-body);
          font-size: 1rem;
          color: #9095a0;
          margin-bottom: 3.5rem;
          max-width: 500px;
          line-height: 1.6;
        }
        .maintenance-btn {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 14px 32px;
          border: 1px solid var(--color-accent);
          background: transparent;
          font-family: var(--font-body);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #ffffff;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          border-radius: 2px;
        }
        .maintenance-btn:hover {
          background: rgba(139, 123, 204, 0.1);
          transform: translateY(-2px);
        }
      `}</style>
      
      <div className="maintenance-container">
        <div className="maintenance-eyebrow">We'll be back soon</div>
        <h1 className="maintenance-title">
          UNDER<br />MAINTENANCE
        </h1>
        <p className="maintenance-desc">
          We're making some improvements to serve you better.<br />
          Thank you for your patience.
        </p>
        
        <Link href="/" className="maintenance-btn">
          GO TO HOMEPAGE
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>
      </div>
    </>
  );
}

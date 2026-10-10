import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <>
      <style>{`
        .not-found-container {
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
        .not-found-404 {
          font-family: var(--font-display);
          font-size: clamp(6rem, 20vw, 15rem);
          font-weight: 900;
          letter-spacing: -0.02em;
          line-height: 1;
          margin-bottom: 1rem;
          color: var(--color-accent);
        }
        .not-found-title {
          font-family: var(--font-display);
          font-size: clamp(1.5rem, 4vw, 2.5rem);
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          margin-bottom: 2rem;
        }
        .not-found-desc {
          font-family: var(--font-body);
          font-size: 1rem;
          color: #9095a0;
          margin-bottom: 3.5rem;
          max-width: 400px;
          line-height: 1.6;
        }
        .not-found-btn {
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
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .not-found-btn:hover {
          background: var(--color-accent);
          color: #050505;
          transform: translateY(-2px);
        }
      `}</style>
      
      <div className="not-found-container">
        <h1 className="not-found-404">404</h1>
        <h2 className="not-found-title">Page Not Found</h2>
        <p className="not-found-desc">
          The page you are looking for doesn't exist, has been moved, or is temporarily unavailable.
        </p>
        
        <Link href="/" className="not-found-btn">
          Return to Bedrock
        </Link>
      </div>
    </>
  );
}

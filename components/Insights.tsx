'use client';

import React, { useContext } from 'react';
import { PovContext } from './PovWorld';

const Insights: React.FC = () => {
  const { isMobile } = useContext(PovContext);
  if (isMobile) return null;

  return (
    <section className="section-block insights-section" id="insights">
      <div className="section-container">
        {/* Title removed */}
      </div>
    </section>
  );
};

export default Insights;

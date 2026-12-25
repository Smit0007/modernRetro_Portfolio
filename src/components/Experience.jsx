import React from 'react';
import { EXPERIENCE } from '../data/portfolio.js';

export default function Experience() {
  return (
    <section className="section-block" id="experience" aria-labelledby="experience-heading">
      <div className="section-header-row">
        <span className="section-pill" id="experience-heading">
          Experience
        </span>
        <span className="section-rule" aria-hidden="true" />
      </div>

      <div className="experience-grid">
        {EXPERIENCE.slice(0, 2).map((entry, idx) => (
          <article key={`${entry.role}-${idx}`} className="experience-card">
            <div className="experience-top">
              <h3 className="experience-role">{entry.role}</h3>
              {entry.duration && <span className="experience-duration">{entry.duration}</span>}
            </div>
            <p className="experience-org">{entry.organization}</p>
            <p className="experience-summary">{entry.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

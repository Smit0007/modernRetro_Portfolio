import React from 'react';
import { SKILL_CATEGORIES } from '../data/portfolio.js';

export default function Skills() {
  return (
    <section className="section-block" id="skills" aria-labelledby="skills-heading">
      <div className="skills-panel">
        <div className="section-header-row" style={{ marginBottom: '1rem' }}>
          <span
            className="section-pill"
            style={{
              background: 'transparent',
              color: 'var(--ink-on-dark)',
              borderColor: 'var(--border-light)',
            }}
          >
            Technical Toolkit
          </span>
          <span className="section-rule" style={{ background: 'var(--border-light)' }} />
        </div>

        <h2 className="section-heading section-heading--light" id="skills-heading">
          Skills &amp; Capabilities
        </h2>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((group) => (
            <div key={group.title} className="skill-group">
              <h3 className="skill-group-title">{group.title}</h3>
              <div className="skill-tags">
                {group.items.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

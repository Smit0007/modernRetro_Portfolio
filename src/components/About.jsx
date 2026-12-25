import React from 'react';
import { PROFILE } from '../data/portfolio.js';

export default function About() {
  return (
    <section className="section-block" id="about" aria-labelledby="about-heading">
      <div className="about-panel">
        <div>
          <span
            className="section-pill"
            style={{
              background: 'rgba(245, 239, 226, 0.12)',
              color: 'var(--ink-on-dark)',
              borderColor: 'var(--border-light)',
              marginBottom: '1.25rem',
            }}
          >
            About Me
          </span>
          <h2 className="section-heading section-heading--light" id="about-heading">
            Curious Mind, Continuous Learning
          </h2>
          <p className="about-text">{PROFILE.aboutParagraph}</p>
        </div>

        <ul className="about-meta-list">
          {PROFILE.aboutMeta.map((item) => (
            <li key={item.label}>
              <span className="about-meta-label">{item.label}</span>
              <span className="about-meta-value">{item.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

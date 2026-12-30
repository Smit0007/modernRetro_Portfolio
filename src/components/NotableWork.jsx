import React from 'react';
import { NOTABLE_WORK } from '../data/portfolio.js';
import { ArrowRight } from './Icons.jsx';

export default function NotableWork() {
  return (
    <section className="section-block" id="notable-work" aria-labelledby="notable-work-heading">
      <div className="section-header-row">
        <span className="section-pill" id="notable-work-heading">
          Other Notable Work
        </span>
        <span className="section-rule" aria-hidden="true" />
      </div>

      <div className="notable-grid">
        {NOTABLE_WORK.map((item) => (
          <article key={item.id} className="notable-card">
            <div className="notable-card-top">
              <span className="notable-category">{item.category}</span>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="notable-link"
                aria-label={`View ${item.title} on GitHub`}
              >
                <span>View</span>
                <ArrowRight size={12} />
              </a>
            </div>

            <h3 className="notable-title">{item.title}</h3>
            <p className="notable-description">{item.description}</p>

            {item.tags?.length > 0 && (
              <div className="project-tags notable-tags">
                {item.tags.map((tag) => (
                  <span key={tag} className="project-tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

import React from 'react';
import { PROJECTS } from '../data/portfolio.js';
import { ArrowRight } from './Icons.jsx';

function ProjectPreviewFallback({ project }) {
  return (
    <svg viewBox="0 0 640 400" fill="none" role="img" aria-label={`${project.title} preview placeholder`}>
      <rect width="640" height="400" fill="#1c1712" />
      <rect x="32" y="34" width="210" height="24" rx="12" fill={project.accent} opacity="0.9" />
      <rect x="32" y="76" width="320" height="16" rx="8" fill="#f5efe2" opacity="0.2" />
      <rect x="32" y="102" width="260" height="12" rx="6" fill="#f5efe2" opacity="0.12" />
      <rect x="32" y="156" width="180" height="196" rx="16" fill="#28211a" stroke="#f5efe2" strokeOpacity="0.1" />
      <rect x="230" y="156" width="378" height="196" rx="16" fill="#28211a" stroke="#f5efe2" strokeOpacity="0.1" />
      <circle cx="545" cy="90" r="46" stroke={project.accent} strokeWidth="2" strokeDasharray="6 6" opacity="0.7" />
      <text
        x="320"
        y="260"
        textAnchor="middle"
        fill="#f5efe2"
        fillOpacity="0.65"
        fontFamily="DM Sans, sans-serif"
        fontSize="16"
        fontWeight="500"
      >
        Drop screenshot in /public/projects/
      </text>
    </svg>
  );
}

export default function Projects() {
  return (
    <section className="section-block" id="projects" aria-labelledby="projects-heading">
      <div className="section-header-row">
        <span className="section-pill">Featured Projects</span>
        <span className="section-rule" aria-hidden="true" />
      </div>

      <h2 className="section-heading" id="projects-heading" style={{ marginBottom: '2rem' }}>
        Selected Engineering Work
      </h2>

      <div className="projects-stack">
        {PROJECTS.map((project) => (
          <article key={project.id} className="project-card">
            <h3 className="project-title">{project.title}</h3>

            <div className="project-top-row">
              <div className="project-media">
                <div className="browser-frame">
                  <div className="browser-bar">
                    <div className="browser-dots" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <span className="browser-url">{project.urlLabel}</span>
                    <span style={{ width: 28 }} />
                  </div>
                  <div className="browser-viewport">
                    {project.screenshot ? (
                      <img
                        src={project.screenshot}
                        alt={`${project.title} interface screenshot`}
                        loading="lazy"
                      />
                    ) : (
                      <ProjectPreviewFallback project={project} />
                    )}
                  </div>
                </div>
              </div>

              <p className="project-description">{project.description}</p>
            </div>

            <ul className="project-highlights">
              {project.highlights.slice(0, 2).map((item, i) => (
                <li key={i}>
                  <span className="highlight-dot" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {project.tags?.length > 0 && (
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="project-tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="project-links">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <span>View Live Project</span>
                  <span className="btn-icon-circle">
                    <ArrowRight size={13} />
                  </span>
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-compact"
              >
                GitHub Source Code
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

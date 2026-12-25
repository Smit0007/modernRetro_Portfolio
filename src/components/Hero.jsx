import React from 'react';
import { PROFILE } from '../data/portfolio.js';
import { ArrowRight } from './Icons.jsx';

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      <div className="hero-content">
        <span className="hero-pill">
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: 'var(--accent-terracotta)',
            }}
          />
          {PROFILE.roleLabel}
        </span>

        <h1 className="hero-title" id="hero-heading">
          {PROFILE.headlineLine1}
          <br />
          <span className="accent">{PROFILE.headlineAccent}</span>
          <br />
          {PROFILE.headlineLine2}
        </h1>

        <p className="hero-intro">{PROFILE.intro}</p>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            <span>View Projects</span>
            <span className="btn-icon-circle">
              <ArrowRight />
            </span>
          </a>
          <a href="#contact" className="btn btn-secondary">
            <span>Contact Me</span>
            <span className="btn-icon-circle">
              <ArrowRight />
            </span>
          </a>
        </div>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <svg className="hero-svg-stage" viewBox="0 0 480 420" fill="none">
          {/* Terracotta Anchor Disc */}
          <circle cx="240" cy="195" r="142" fill="#b6532c" />

          {/* Olive Geometric Surface */}
          <rect x="275" y="135" width="165" height="190" rx="28" fill="#67664b" />

          {/* Dark Topographic / Grid Card */}
          <g transform="translate(230 220)">
            <rect width="170" height="145" rx="22" fill="#1c1712" />
            <circle cx="132" cy="36" r="14" fill="#b6532c" />
            <path
              d="M12 115 C45 80, 68 125, 96 88 C124 52, 142 98, 158 78"
              stroke="#f5efe2"
              strokeOpacity="0.65"
              strokeWidth="1.4"
              fill="none"
            />
            <path
              d="M12 128 C48 96, 72 132, 102 100 C128 72, 145 110, 158 92"
              stroke="#f5efe2"
              strokeOpacity="0.32"
              strokeWidth="1"
              fill="none"
            />
            <path
              d="M28 18 V128 M62 18 V128 M96 18 V128 M130 18 V128"
              stroke="#f5efe2"
              strokeOpacity="0.08"
              strokeWidth="1"
            />
          </g>

          {/* Subtle Wireframe Ellipsoid */}
          <g transform="translate(310 155)" opacity="0.55">
            <ellipse cx="48" cy="24" rx="44" ry="20" stroke="#f5efe2" strokeWidth="1" />
            <ellipse cx="48" cy="24" rx="24" ry="20" stroke="#f5efe2" strokeWidth="1" />
            <line x1="4" y1="24" x2="92" y2="24" stroke="#f5efe2" strokeWidth="1" />
          </g>

          {/* Orbital Ring 1 */}
          <g className="orbit-spin">
            <ellipse
              cx="240"
              cy="210"
              rx="188"
              ry="78"
              transform="rotate(-18 240 210)"
              stroke="#1c1712"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeDasharray="5 5"
            />
            <circle cx="72" cy="256" r="6" fill="#1c1712" />
            <circle cx="408" cy="162" r="5" fill="#f5efe2" stroke="#1c1712" strokeWidth="1.5" />
          </g>

          {/* Orbital Ring 2 */}
          <g className="orbit-spin-reverse">
            <circle
              cx="240"
              cy="210"
              r="164"
              stroke="#1c1712"
              strokeOpacity="0.18"
              strokeWidth="1"
            />
            <circle cx="118" cy="100" r="5" fill="#b6532c" />
          </g>

          {/* Personal Initials Monogram Badge */}
          <g transform="translate(88 128)">
            <circle cx="42" cy="42" r="40" fill="#1c1712" />
            <circle cx="42" cy="42" r="33" stroke="#f5efe2" strokeOpacity="0.22" strokeWidth="1" />
            <text
              x="42"
              y="49"
              textAnchor="middle"
              fill="#f5efe2"
              fontFamily="Archivo Black, sans-serif"
              fontSize="24"
              letterSpacing="1"
            >
              {PROFILE.initials}
            </text>
          </g>

          {/* Decorative Cream Engineering Note Card */}
          <g transform="translate(52 252)">
            <rect width="142" height="92" rx="18" fill="#fbf7ef" stroke="#1c1712" strokeOpacity="0.2" />
            <line x1="18" y1="26" x2="86" y2="26" stroke="#b6532c" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="18" y1="42" x2="118" y2="42" stroke="#1c1712" strokeOpacity="0.45" strokeWidth="1.4" />
            <line x1="18" y1="54" x2="104" y2="54" stroke="#1c1712" strokeOpacity="0.28" strokeWidth="1.4" />
            <circle cx="114" cy="70" r="6" fill="#67664b" />
          </g>

          {/* Four-point Star Accent */}
          <path
            d="M398 54 L401.5 64.5 L412 68 L401.5 71.5 L398 82 L394.5 71.5 L384 68 L394.5 64.5 Z"
            fill="#1c1712"
          />
        </svg>
      </div>
    </section>
  );
}

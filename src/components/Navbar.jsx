import React, { useMemo, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio.js';
import { useActiveSection } from '../hooks/useActiveSection.js';
import { ArrowRight, BrandEmblem, MenuIcon } from './Icons.jsx';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const sectionIds = useMemo(
    () => NAV_ITEMS.map((item) => item.href.replace('#', '')),
    []
  );
  const activeId = useActiveSection(sectionIds);

  return (
    <header className="site-header" id="top">
      <div className="container">
        <nav className="nav-bar" aria-label="Primary navigation">
          <a href="#home" className="nav-brand">
            <BrandEmblem size={24} />
            <span>{PROFILE.brandName}</span>
          </a>

          <ul className="nav-links">
            {NAV_ITEMS.map((item) => {
              const id = item.href.replace('#', '');
              const isActive = activeId === id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={isActive ? 'is-active' : undefined}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="nav-actions">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-resume-nav nav-cta"
            >
              <span>Resume</span>
            </a>
            <a href="#contact" className="btn btn-primary nav-cta">
              <span>Let&apos;s Talk</span>
              <span className="btn-icon-circle">
                <ArrowRight size={12} />
              </span>
            </a>

            <button
              type="button"
              className="nav-toggle"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </nav>

        <div id="mobile-nav" className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

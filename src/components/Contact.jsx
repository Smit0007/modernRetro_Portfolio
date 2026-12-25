import React from 'react';
import { PROFILE } from '../data/portfolio.js';
import { ArrowRight } from './Icons.jsx';

export default function Contact() {
  const { contact } = PROFILE;
  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}`;

  return (
    <section className="section-block" id="contact" aria-labelledby="contact-heading">
      <div className="contact-panel">
        <div>
          <span className="contact-eyebrow">Ready to Work</span>
          <h2 className="section-heading section-heading--light" id="contact-heading">
            {contact.heading}
          </h2>
          <p className="contact-copy">{contact.invitation}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            <a href={`mailto:${contact.email}`} className="btn btn-cream">
              <span>Start a Conversation</span>
              <span className="btn-icon-circle">
                <ArrowRight size={13} />
              </span>
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-resume-contact btn-compact"
            >
              <span>Resume</span>
            </a>
          </div>
        </div>

        <div className="contact-details">
          <div>
            <span className="contact-item-label">Email</span>
            <a href={`mailto:${contact.email}`} className="contact-item-link">
              {contact.email}
            </a>
          </div>
          <div>
            <span className="contact-item-label">WhatsApp</span>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="contact-item-link">
              {contact.whatsappDisplay}
            </a>
          </div>
          <div>
            <span className="contact-item-label">Social Profiles</span>
            <div className="social-row">
              <a href={contact.github} target="_blank" rel="noreferrer" className="social-pill">
                GitHub
              </a>
              <a href={contact.linkedin} target="_blank" rel="noreferrer" className="social-pill">
                LinkedIn
              </a>
              <a href={contact.facebook} target="_blank" rel="noreferrer" className="social-pill">
                Facebook
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

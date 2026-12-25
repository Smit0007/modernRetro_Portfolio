import React from 'react';

export function BrandEmblem({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="14" cy="14" r="12" stroke="#b6532c" strokeWidth="1.5" strokeDasharray="3 3" />
      <path
        d="M14 4L16.1 11.9L24 14L16.1 16.1L14 24L11.9 16.1L4 14L11.9 11.9L14 4Z"
        fill="#b6532c"
      />
      <circle cx="14" cy="14" r="2.2" fill="#f5efe2" />
    </svg>
  );
}

export function ArrowRight({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MenuIcon({ open }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      {open ? (
        <path
          d="M4 4L14 14M14 4L4 14"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M3 5H15M3 9H15M3 13H15"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export function WireframeGlobe({ size = 64 }) {
  return (
    <svg width={size} height={size * 0.6} viewBox="0 0 96 58" fill="none" aria-hidden="true">
      <ellipse cx="48" cy="29" rx="44" ry="24" stroke="rgba(245,239,226,0.35)" strokeWidth="1" />
      <ellipse cx="48" cy="29" rx="28" ry="24" stroke="rgba(245,239,226,0.25)" strokeWidth="1" />
      <ellipse cx="48" cy="29" rx="12" ry="24" stroke="rgba(245,239,226,0.25)" strokeWidth="1" />
      <line x1="4" y1="29" x2="92" y2="29" stroke="rgba(245,239,226,0.35)" strokeWidth="1" />
      <line x1="12" y1="16" x2="84" y2="16" stroke="rgba(245,239,226,0.18)" strokeWidth="1" />
      <line x1="12" y1="42" x2="84" y2="42" stroke="rgba(245,239,226,0.18)" strokeWidth="1" />
    </svg>
  );
}

import React from 'react';

export function PastelBow({ className = 'w-14 h-9' }) {
  return (
    <svg
      viewBox="0 0 120 74"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Ribbon tails */}
      <path
        d="M52 40L32 68L47 62L57 44Z"
        fill="#f472b6"
        stroke="#db2777"
        strokeOpacity="0.25"
        strokeWidth="1.5"
      />
      <path
        d="M68 40L88 68L73 62L63 44Z"
        fill="#ec4899"
        stroke="#db2777"
        strokeOpacity="0.25"
        strokeWidth="1.5"
      />
      {/* Left loop */}
      <path
        d="M54 34C38 14 14 14 14 34C14 52 38 50 54 38Z"
        fill="#fda4cf"
        stroke="#f472b6"
        strokeWidth="2"
      />
      {/* Right loop */}
      <path
        d="M66 34C82 14 106 14 106 34C106 52 82 50 66 38Z"
        fill="#f9a8d4"
        stroke="#f472b6"
        strokeWidth="2"
      />
      {/* Center knot */}
      <rect
        x="51"
        y="26"
        width="18"
        height="18"
        rx="8"
        fill="#f472b6"
        stroke="#ffffff"
        strokeWidth="2"
      />
    </svg>
  );
}

export function PrincessCrown({ className = 'w-12 h-10' }) {
  return (
    <svg
      viewBox="0 0 80 60"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 44L6 18L24 30L40 10L56 30L74 18L68 44H12Z"
        fill="url(#crownGrad)"
        stroke="#e1953c"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect x="12" y="46" width="56" height="7" rx="3.5" fill="#f472b6" />
      <circle cx="6" cy="15" r="3.5" fill="#fef08a" stroke="#e1953c" strokeWidth="1.5" />
      <circle cx="40" cy="7" r="4" fill="#fef08a" stroke="#e1953c" strokeWidth="1.5" />
      <circle cx="74" cy="15" r="3.5" fill="#fef08a" stroke="#e1953c" strokeWidth="1.5" />
      <circle cx="40" cy="34" r="3.5" fill="#fb7185" />
      <defs>
        <linearGradient id="crownGrad" x1="6" y1="10" x2="74" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
      </defs>
    </svg>
  );
}

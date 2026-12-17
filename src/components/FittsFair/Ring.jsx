import React from 'preact/compat';

// A hoop seen slightly from above. Drawn in two halves so a prize can stand inside it.
const FULL = 'M60 4C92 4 116 15 116 29S92 54 60 54 4 43 4 29 28 4 60 4Zm0 13c-24 0-42 5-42 12s18 12 42 12 42-5 42-12-18-12-42-12Z';

export default function Ring({ half, className = '' }) {
  const box = half === 'back' ? '0 0 120 29' : half === 'front' ? '0 29 120 29' : '0 0 120 58';
  return (
    <svg className={`ring ${className}`} viewBox={box} aria-hidden="true" focusable="false">
      <path d={FULL} fill="var(--hoop)" fillRule="evenodd" />
      <path d="M10 29C10 18 32 10 60 10s50 8 50 19M12 33c4 9 24 15 48 15s44-6 48-15" fill="none" stroke="var(--hoop-stripe)" strokeWidth="5" strokeDasharray="13 15" />
    </svg>
  );
}

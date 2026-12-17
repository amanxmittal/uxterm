import React from 'preact/compat';

const DARK = '#2a0712';
const LEAF = '#22a457';
const DEEP = '#0c7a43';

// The parrot stands on its perch and looks right, towards the cards.
export default function Parrot({ mood }) {
  return (
    <svg className="parrot" data-mood={mood} viewBox="0 0 240 280" aria-hidden="true" focusable="false">
      <path d="M8 206h224v13H8Z" fill="#a3561f" />
      <path d="M8 206h224v5H8Z" fill="#c9793a" />
      <g className="parrot__bird">
        <path d="M76 150Q40 208 34 274q26-8 44-44 14-30 28-58Z" fill={DEEP} />
        <path d="M84 160Q62 216 60 262q22-14 34-48 8-24 18-42Z" fill="#2fc4d6" />
        <path d="M74 92Q52 160 88 196q30 24 64 4 34-24 28-82L150 60Z" fill={LEAF} />
        <path d="M128 112q52-6 46 42-6 36-34 48-30-14-30-46 0-30 18-44Z" fill="#8fe06a" />
        <path className="parrot__wing" d="M76 96q42-4 56 34 6 34-22 70-44-20-44-64 0-28 10-40Z" fill={DEEP} />
        <path className="parrot__wing" d="M84 128q18 4 26 22M80 148q16 4 24 20" fill="none" stroke={LEAF} strokeWidth="6" strokeLinecap="round" />
        <g className="parrot__head">
          <path d="M84 104Q66 22 132 18q58 0 56 54-2 40-46 48-36 6-58-16Z" fill={LEAF} />
          <path d="M82 94q34 30 98 2 2 12-6 18-46 24-90-2-4-8-2-18Z" fill="#ff8fb0" />
          <path d="M82 94q34 30 98 2 2 5 1 8-60 24-100-2 0-4 1-8Z" fill={DARK} />
          <path d="M172 78q22 2 26 16-16 10-28-2Z" fill="#b01f22" />
          <path d="M168 40q44-2 42 46-12-14-40-12-12-18-2-34Z" fill="#e5322d" />
          <circle cx="146" cy="54" r="15" fill="#ffd028" />
          <circle className="parrot__eye" cx="148" cy="54" r="8" fill={DARK} />
          <circle cx="151" cy="51" r="2.5" fill="#fff8ea" />
        </g>
        <path d="M112 196v16M124 198v14M142 198v14M154 194v18" stroke="#f0a81c" strokeWidth="8" strokeLinecap="round" />
      </g>
    </svg>
  );
}

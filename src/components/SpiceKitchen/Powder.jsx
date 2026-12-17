import React from 'preact/compat';

// A steel bowl of spice, seen from above.
const SPECKS = [[34, 38], [58, 28], [70, 48], [42, 62], [62, 70], [28, 54], [50, 46], [46, 78], [74, 62], [44, 24]];

export default function Powder({ color }) {
  return (
    <svg className="powder" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <circle cx="50" cy="50" r="49" fill="#7d9096" />
      <circle cx="50" cy="50" r="45" fill="#f1f6f6" />
      <circle cx="50" cy="50" r="38" fill={color} />
      <path d="M22 62Q40 46 56 58T80 46Q86 74 62 85 34 88 22 62Z" fill="#000" opacity="0.12" />
      {SPECKS.map(([x, y], i) => (
        <circle key={x + y} cx={x} cy={y} r={i % 3 ? 1.6 : 2.4} fill={i % 2 ? '#fff' : '#000'} opacity="0.28" />
      ))}
    </svg>
  );
}

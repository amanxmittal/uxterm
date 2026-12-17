import React from 'preact/compat';

function Shape({ x, y, w, h, c, r, a, kind }) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const turn = a ? `rotate(${a} ${cx} ${cy})` : undefined;
  if (kind === 'triangle') {
    const points = [[0.5, 0.04], [0.98, 0.92], [0.02, 0.92]]
      .map(([px, py]) => `${x + w * px},${y + h * py}`)
      .join(' ');
    return <polygon points={points} fill={c} stroke={c} strokeWidth="2" strokeLinejoin="round" transform={turn} />;
  }
  if (r.startsWith('50%') && r !== '50% 50% 20% 20%') {
    return <ellipse cx={cx} cy={cy} rx={w / 2} ry={h / 2} fill={c} transform={turn} />;
  }
  // Corner radii written in px were drawn on a plate about 230px wide.
  const corner = r.includes('%') ? (Math.min(w, h) * Math.min(parseFloat(r), 50)) / 100 : parseFloat(r) / 2.3;
  return <rect x={x} y={y} width={w} height={h} rx={corner} fill={c} transform={turn} />;
}

export default function Plate({ dish, className = '' }) {
  return (
    <svg className={`plate ${className}`} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <circle cx="50" cy="50" r="50" fill="#b9c1c3" />
      <circle cx="50" cy="50" r="47" fill="#f4f6f5" />
      <circle cx="50" cy="50" r="39" fill="#dfe4e4" />
      {dish.bits.map((bit, i) => (
        <Shape key={i} {...bit} />
      ))}
    </svg>
  );
}

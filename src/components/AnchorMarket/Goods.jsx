import React from 'preact/compat';

const PLUM = '#2e0a3c';
const CREAM = '#fff0dc';
const GOLD = '#ffbf3f';
const PINK = '#f2417e';
const TEAL = '#16a79a';

const range = (n) => Array.from({ length: n }, (_, i) => i);

// Every piece sits in a 240 x 240 box.
const ART = {
  rug: (
    <>
      {range(13).map((i) => (
        <path key={i} d={`M${48 + i * 12} 14v212`} stroke={CREAM} strokeWidth="4" strokeLinecap="round" />
      ))}
      <path d="M38 26h164v188H38Z" fill={TEAL} />
      <path d="M50 38h140v164H50Z" fill={CREAM} />
      <path d="M58 46h124v148H58Z" fill="#c9262c" />
      <path d="M120 58l50 62-50 62-50-62Z" fill={GOLD} />
      <path d="M120 78l34 42-34 42-34-42Z" fill={PLUM} />
      <path d="M120 98l18 22-18 22-18-22Z" fill={PINK} />
      <path d="M58 46h30L58 82ZM182 46h-30l30 36ZM58 194h30l-30-36ZM182 194h-30l30-36Z" fill={TEAL} />
      {range(8).map((i) => (
        <path key={i} d={`M${50 + i * 18} 26l7 12h-14ZM${50 + i * 18} 214l7-12h-14Z`} fill={GOLD} />
      ))}
    </>
  ),
  shoes: (
    <>
      {[
        [0, 0],
        [34, 62],
      ].map(([x, y]) => (
        <g key={y} transform={`translate(${x} ${y})`}>
          <path d="M14 96q-12-34 8-42 14-4 14 10-2 10-10 8 2 14 18 20 60 2 92-8 40-8 46 14 6 22-12 28-60 12-112 4-34-6-44-34Z" fill={y ? PINK : '#d92f6c'} />
          <path d="M84 92q32 0 54-8 36-6 40 10-30 16-74 12-18-2-20-14Z" fill={PLUM} />
          <path d="M20 108q16 20 40 22 60 6 108-4" fill="none" stroke={GOLD} strokeWidth="6" strokeLinecap="round" />
          {[
            [48, 104],
            [66, 110],
            [84, 116],
            [104, 118],
            [126, 117],
            [148, 114],
          ].map(([cx, cy]) => (
            <circle key={cx} cx={cx} cy={cy} r="4.5" fill={CREAM} />
          ))}
          <circle cx="29" cy="62" r="7" fill={GOLD} />
        </g>
      ))}
    </>
  ),
  lamp: (
    <>
      <path d="M120 8q30 34 0 58-30-24 0-58Z" fill="#ff7a1f" />
      <path d="M120 30q14 18 0 34-14-16 0-34Z" fill={CREAM} />
      <path d="M38 66h164q-8 42-82 42T38 66Z" fill={GOLD} />
      <path d="M38 66h164l-4 12H42Z" fill="#d98a12" />
      <path d="M106 106h28l-4 18h-20Z" fill="#d98a12" />
      <ellipse cx="120" cy="134" rx="24" ry="13" fill={GOLD} />
      <path d="M110 146h20v30h-20Z" fill="#d98a12" />
      <ellipse cx="120" cy="176" rx="20" ry="9" fill={GOLD} />
      <path d="M108 184h24q4 22 54 30v14H54v-14q50-8 54-30Z" fill={GOLD} />
      <path d="M54 214h132v14H54Z" fill="#d98a12" />
      {range(7).map((i) => (
        <circle key={i} cx={66 + i * 18} cy={88 + [0, 6, 9, 10, 9, 6, 0][i]} r="4" fill="#9c5a05" />
      ))}
    </>
  ),
  scarf: (
    <>
      <path d="M14 30h212" stroke="#a8602a" strokeWidth="12" strokeLinecap="round" />
      <path d="M56 24h68v178H56Z" fill="#0f857b" />
      <path d="M104 24h84v150h-84Z" fill={TEAL} />
      <path d="M104 150h84v24h-84ZM56 178h48v24H56Z" fill={CREAM} />
      {range(4).map((i) => (
        <path key={i} d={`M${114 + i * 21} 152l8 20h-16Z`} fill={PINK} />
      ))}
      {range(9).map((i) => {
        const x = 125 + (i % 3) * 21;
        const y = 54 + Math.floor(i / 3) * 36;
        return (
          <g key={i}>
            <path d={`M${x} ${y - 12}q12 12 0 24-12-12 0-24Z`} fill={GOLD} />
            <circle cx={x} cy={y + 1} r="3" fill={PLUM} />
          </g>
        );
      })}
      {range(4).map((i) => (
        <circle key={i} cx="80" cy={54 + i * 36} r="7" fill={GOLD} />
      ))}
      {range(8).map((i) => (
        <path key={i} d={`M${108 + i * 11} 174v18`} stroke={CREAM} strokeWidth="4" strokeLinecap="round" />
      ))}
      {range(4).map((i) => (
        <path key={i} d={`M${61 + i * 12} 202v18`} stroke={CREAM} strokeWidth="4" strokeLinecap="round" />
      ))}
    </>
  ),
};

export default function Goods({ name }) {
  return (
    <svg className="goods" viewBox="0 0 240 240" aria-hidden="true" focusable="false">
      {ART[name]}
    </svg>
  );
}

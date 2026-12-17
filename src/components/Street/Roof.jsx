import React from 'preact/compat';

const CREAM = '#fff8ea';
const range = (n) => Array.from({ length: n }, (_, i) => i);

// Every roof sits on the bottom edge of a 240 x 96 box, as wide as its shop.
const ROOFS = {
  canteen: (
    <>
      <path d="M176 34h26v40h-26Z" fill="#8f0c1c" />
      <path className="steam" d="M189 28q-9-8 0-15t0-12" fill="none" stroke={CREAM} strokeWidth="6" strokeLinecap="round" />
      <path d="M0 96V62h52q6-40 68-40t68 40h52v34Z" fill="#ff8fb0" />
      <path d="M0 58h54v8H0ZM186 58h54v8h-54Z" fill="#8f0c1c" />
      <circle cx="120" cy="62" r="24" fill="#8f0c1c" />
      <circle cx="120" cy="62" r="18" fill={CREAM} />
      <circle cx="120" cy="62" r="11" fill="#ffc53a" />
    </>
  ),
  fair: (
    <>
      <path d="M120 24V2" stroke="var(--beam)" strokeWidth="5" strokeLinecap="round" />
      <path className="flag" d="M122 2l32 8-32 9Z" fill="#e23b2e" />
      <path d="M120 22Q96 72 0 96h240Q144 72 120 22Z" fill={CREAM} />
      {[[0, 34], [69, 103], [137, 171], [206, 240]].map(([a, b]) => (
        <path key={a} d={`M120 22Q${(a + 120) / 2 + (a - 120) * 0.08} 72 ${a} 96h${b - a}Q${(b + 120) / 2 + (b - 120) * 0.08} 72 120 22Z`} fill="#e23b2e" />
      ))}
    </>
  ),
  market: (
    <>
      <path d="M120 16V6" stroke="var(--beam)" strokeWidth="6" strokeLinecap="round" />
      <path d="M0 96Q10 14 120 14T240 96Z" fill="#f2417e" />
      <path d="M48 96Q54 14 120 14T192 96Z" fill="#ffbf3f" />
      <path d="M96 96Q98 14 120 14T144 96Z" fill="#f2417e" />
    </>
  ),
  grocer: (
    <>
      <path d="M14 96V52L120 10l106 42v44Z" fill="#2fa65a" />
      <path d="M4 56L120 8l116 48" fill="none" stroke="var(--beam)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M96 92V62q0-22 24-22t24 22v30Z" fill="#062818" />
      <path d="M102 92V63q0-17 15-17v46ZM123 46q15 0 15 17v29h-15Z" fill="#ffe27a" />
      <path d="M88 84h64v12H88Z" fill="#c4562b" />
      <path d="M92 84q4-16 12-4 4-16 12-2 6-14 12 0 8-12 12 2 6-6 8 4Z" fill="#8fe06a" />
    </>
  ),
  workshop: (
    <>
      <path d="M24 78V12M216 78V12" stroke="var(--beam)" strokeWidth="6" strokeLinecap="round" />
      <path d="M24 16q96 16 192 0" fill="none" stroke="var(--beam)" strokeWidth="3" />
      <g className="cloths">
        <path d="M44 19h38v46H44Z" fill="#c22f27" />
        <path d="M96 23h48v38H96Z" fill="#ffc53a" />
        <path d="M158 22h38v46h-38Z" fill="#2b2f9e" />
        {range(3).map((i) => (
          <React.Fragment key={i}>
            <circle cx="63" cy={30 + i * 13} r="4" fill={CREAM} />
            <circle cx={108 + i * 12} cy="42" r="4" fill="#c22f27" />
            <circle cx="177" cy={33 + i * 13} r="4" fill={CREAM} />
          </React.Fragment>
        ))}
      </g>
      <path d="M0 76h240v20H0Z" fill="#9468e8" />
      <path d="M0 76h240v6H0Z" fill="#21104d" />
    </>
  ),
  kitchen: (
    <>
      {/* A pot left to simmer on the terrace */}
      <path className="steam" d="M120 26q-9-7 0-13t0-11" fill="none" stroke={CREAM} strokeWidth="6" strokeLinecap="round" />
      <path d="M66 44h14v9H66ZM160 44h14v9h-14Z" fill="#55676d" />
      <path d="M78 38h84v22q0 16-16 16H94q-16 0-16-16Z" fill="#7d9096" />
      <path d="M74 32h92v8H74Z" fill="#f1f6f6" />
      <path d="M0 74h240v22H0Z" fill="#54d1c2" />
      <path d="M0 70h240v8H0Z" fill="#4a0d12" />
      {range(6).map((i) => <path key={i} d={`M${20 + i * 40} 82l8 7-8 7-8-7Z`} fill="#4a0d12" />)}
    </>
  ),
  tiffin: (
    <>
      {/* A railway station front, where lunchboxes change trains */}
      <path d="M0 62h240v34H0Z" fill="#2c50dc" />
      <path d="M76 96V30L120 6l44 24v66Z" fill="#2c50dc" />
      <path d="M68 34L120 5l52 29" fill="none" stroke={CREAM} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="120" cy="54" r="21" fill={CREAM} />
      <path d="M120 41v13l9 6" fill="none" stroke="#12206e" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {[10, 42, 174, 206].map((x) => <path key={x} d={`M${x} 96V84q0-10 12-10t12 10v12Z`} fill={CREAM} />)}
    </>
  ),
  parrot: (
    <>
      {/* The parrot sits under a tree */}
      <path d="M108 60h24l6 36h-36Z" fill="#a3561f" />
      <path d="M20 92Q-8 76 14 58 10 34 44 34 56 10 92 18q28-20 58 0 36-6 44 20 34 0 32 26 18 18-8 28Z" fill="#0c7a43" />
      <path d="M44 74Q30 56 56 50 66 32 90 40q26-16 44 2 32-8 36 14 24 4 14 18Z" fill="#22a457" />
      {[[58, 64], [94, 54], [132, 62], [166, 64], [110, 30]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" fill="#ff6a4d" />)}
    </>
  ),
};

export default function Roof({ shop }) {
  return (
    <svg className="shop__roof" viewBox="0 0 240 96" aria-hidden="true" focusable="false">
      {ROOFS[shop]}
    </svg>
  );
}

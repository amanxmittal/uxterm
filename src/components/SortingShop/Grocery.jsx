import React from 'preact/compat';

const INK = '#062818';
const CREAM = '#fff6dc';
const RED = '#f0452b';
const YELLOW = '#ffd02e';
const LEAF = '#3fbf6b';

// Each item sits on the bottom edge of a 100 x 100 box.
const ART = {
  banana: (
    <>
      <path d="M22 10l12-6 6 18q0 44 52 50 6 14-8 20Q18 94 16 34Z" fill={YELLOW} />
      <path d="M28 28q2 52 58 60-58 4-66-46Z" fill="#f0a81c" />
      <path d="M22 10l12-6 4 12-13 5Z" fill="#7a4a12" />
      <path d="M92 72q6 14-8 20l-3-9Z" fill="#7a4a12" />
    </>
  ),
  tomato: (
    <>
      <path d="M50 28q44-14 44 28 0 44-44 44T6 56q0-42 44-28Z" fill={RED} />
      <path d="M16 46q4-14 18-14" fill="none" stroke="#ff9c86" strokeWidth="6" strokeLinecap="round" />
      <path d="M50 30L26 22l17-3 4-15h7l3 15 18 3Z" fill={LEAF} />
    </>
  ),
  mango: (
    <>
      <path d="M58 18q36 4 36 40 0 42-44 42Q6 100 6 66q0-22 26-34 12-6 26-14Z" fill="#ffb02e" />
      <path d="M94 58q0 42-44 42-20 0-32-9 60 2 64-59 12 8 12 26Z" fill="#f2712b" />
      <path d="M58 20q6-18 32-16-4 20-32 16Z" fill={LEAF} />
      <path d="M58 21V8" stroke="#7a4a12" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  milk: (
    <>
      <path d="M20 34L34 8h32l14 26v66H20Z" fill={CREAM} />
      <path d="M60 34l6-26 14 26v66H60Z" fill="#cfe3f5" />
      <path d="M32 2h36v10H32Z" fill="#4d8fe0" />
      <path d="M20 54h40v24H20Z" fill="#4d8fe0" />
      <path d="M60 54h20v24H60Z" fill="#346fb8" />
      <path d="M40 58q12 15 0 16-12-1 0-16Z" fill={CREAM} />
    </>
  ),
  cheese: (
    <>
      <path d="M4 60L74 24q22 10 22 36Z" fill="#ffe27a" />
      <path d="M4 60h92v40H4Z" fill={YELLOW} />
      <circle cx="26" cy="80" r="9" fill="#e59a12" />
      <circle cx="58" cy="74" r="6" fill="#e59a12" />
      <circle cx="78" cy="88" r="8" fill="#e59a12" />
      <ellipse cx="66" cy="44" rx="9" ry="5" fill="#e59a12" />
    </>
  ),
  'ice cream': (
    <>
      <path d="M26 52h48L50 100Z" fill="#e0953f" />
      <path d="M34 54l24 30M50 54l14 18M66 54L42 84M50 54L36 72" stroke="#a8602a" strokeWidth="3" />
      <circle cx="33" cy="40" r="19" fill="#ff8fb3" />
      <circle cx="67" cy="40" r="19" fill={CREAM} />
      <circle cx="50" cy="24" r="20" fill="#ff8fb3" />
      <circle cx="54" cy="6" r="6" fill={RED} />
      <path d="M20 50q30 14 60 0" stroke="#ff8fb3" strokeWidth="6" fill="none" strokeLinecap="round" />
    </>
  ),
  bread: (
    <>
      <path d="M12 40Q4 14 34 14h34q28 0 20 26v60H12Z" fill="#b8692a" />
      <path d="M20 40q-6-18 14-18h26q20 0 14 18v52H20Z" fill="#ffe3b0" />
      <path d="M34 40v12M47 60v12M60 42v12" stroke="#e0a862" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  rice: (
    <>
      <path d="M24 24q26 10 52 0 22 40 14 76H10q-8-36 14-76Z" fill={CREAM} />
      <path d="M20 4q30 12 60 0l-6 22q-24 8-48 0Z" fill="#e8d3a0" />
      <path d="M25 24q25 10 50 0" fill="none" stroke={RED} strokeWidth="6" strokeLinecap="round" />
      <path d="M50 48q8 10 0 22-8-12 0-22ZM34 62q10 4 10 17-12-4-10-17ZM66 62q2 13-10 17 0-13 10-17Z" fill={LEAF} />
      <path d="M50 70v20" stroke={LEAF} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  biscuits: (
    <>
      <path d="M4 56l10-8 10 8v36l-10 8-10-8ZM96 56l-10-8-10 8v36l10 8 10-8Z" fill="#b32813" />
      <path d="M16 50h68v50H16Z" fill={RED} />
      <circle cx="50" cy="34" r="26" fill="#e0953f" />
      <circle cx="40" cy="26" r="4" fill="#7a4a12" />
      <circle cx="58" cy="22" r="4" fill="#7a4a12" />
      <circle cx="51" cy="38" r="4" fill="#7a4a12" />
      <path d="M16 52h68v48H16Z" fill={RED} />
      <path d="M26 64h48v24H26Z" fill={YELLOW} />
      <path d="M34 72h32M40 80h20" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
};

export default function Grocery({ name }) {
  return (
    <svg className="grocery" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      {ART[name]}
    </svg>
  );
}

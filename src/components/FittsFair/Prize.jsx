import React from 'preact/compat';

const INK = '#10133f';
const MARIGOLD = '#ffc53a';
const RED = '#e23b2e';
const CREAM = '#fff3da';

// Each prize stands on the bottom edge of a 100 x 100 box.
const ART = {
  pot: (
    <>
      <ellipse cx="50" cy="62" rx="43" ry="37" fill="#c4562b" />
      <path d="M10 50a43 37 0 0 1 14-19c-5 14-4 40 8 60A43 37 0 0 1 10 50Z" fill="#9c3d1b" />
      <path d="M33 14h34l-5 17H38Z" fill="#c4562b" />
      <ellipse cx="50" cy="13" rx="23" ry="7" fill="#dd7443" />
      <ellipse cx="50" cy="13" rx="16" ry="4" fill="#5e210c" />
      <path d="M9 56q10 10 20.5 0t20.5 0 20.5 0 20.5 0" fill="none" stroke={CREAM} strokeWidth="4" strokeLinecap="round" />
      {[19, 34.5, 50, 65.5, 81].map((x) => <circle key={x} cx={x} cy="73" r="3" fill={CREAM} />)}
    </>
  ),
  drum: (
    <>
      <path d="M12 22h76l-7 66a31 10 0 0 1-62 0Z" fill={RED} />
      <path d="M12 24l14 66 12-63 12 71 12-71 12 63 14-66" fill="none" stroke={CREAM} strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="50" cy="20" rx="39" ry="13" fill={INK} />
      <ellipse cx="50" cy="18" rx="36" ry="11" fill={CREAM} />
      <ellipse cx="50" cy="18" rx="14" ry="4.5" fill={INK} />
    </>
  ),
  elephant: (
    <>
      <path d="M30 62h14v38H30zM68 62h14v38H68z" fill="#4c6fd1" />
      <path d="M22 58a32 30 0 0 1 64 0v22H22Z" fill="#6d8ee8" />
      <path d="M86 55q9 8 5 24" fill="none" stroke="#4c6fd1" strokeWidth="4" strokeLinecap="round" />
      <path d="M40 29h30l6 36H36Z" fill={RED} />
      <path d="M37 59h38l1 6H36ZM39 34h32l1 5H38Z" fill={MARIGOLD} />
      <circle cx="25" cy="42" r="20" fill="#6d8ee8" />
      <path d="M8 44q-5 26 3 40 5 6 10 1" fill="none" stroke="#6d8ee8" strokeWidth="11" strokeLinecap="round" />
      <path d="M30 28q17 3 14 23-6 10-15 2Z" fill="#4c6fd1" />
      <circle cx="17" cy="39" r="3" fill={INK} />
      <path d="M17 58q-2 8-9 8" fill="none" stroke={CREAM} strokeWidth="4.5" strokeLinecap="round" />
    </>
  ),
  kettle: (
    <>
      <path d="M26 44Q28 8 54 8t30 36" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <path d="M30 70 4 46l10-5 26 18Z" fill="#8f9cab" />
      <path d="M26 46h56l10 46q0 8-9 8H25q-9 0-9-8Z" fill="#c9d2dc" />
      <path d="M68 46h14l10 46q0 8-9 8H72q4-30-4-54Z" fill="#8f9cab" />
      <ellipse cx="54" cy="45" rx="28" ry="7" fill="#eef2f6" />
      <circle cx="54" cy="36" r="6" fill={RED} />
    </>
  ),
  bottle: (
    <>
      <path d="M38 6h24v20q0 8 8 14 6 5 6 14v38q0 8-8 8H32q-8 0-8-8V54q0-9 6-14 8-6 8-14Z" fill="#ff7fa8" />
      <path d="M33 52v38" stroke="#ffd0de" strokeWidth="7" strokeLinecap="round" />
      <path d="M24 60h52v24H24Z" fill={CREAM} />
      <circle cx="50" cy="72" r="8" fill={RED} />
      <circle cx="50" cy="33" r="8" fill="#ffe3ec" />
      <rect x="34" y="2" width="32" height="10" rx="4" fill={INK} />
    </>
  ),
  top: (
    <>
      <path d="M44 4h12v22H44Z" fill="#8a4b1f" />
      <path d="M8 42Q8 24 50 24t42 18Q92 70 54 92L50 100l-4-8Q8 70 8 42Z" fill={RED} />
      <path d="M9 46q41 16 82 0-1 9-6 17-35 12-70 0-5-8-6-17Z" fill={MARIGOLD} />
      <path d="M26 76q24 7 48 0-7 8-15 13H41q-8-5-15-13Z" fill={CREAM} />
    </>
  ),
  mango: (
    <>
      <path d="M58 16q34 6 34 42 0 42-42 42Q8 100 8 66q0-22 24-34 12-6 26-16Z" fill={MARIGOLD} />
      <path d="M92 58q0 42-42 42-20 0-31-9 60 4 62-58 11 8 11 25Z" fill="#f08a24" />
      <path d="M57 18q6-18 30-16-4 18-30 16Z" fill="#2f9e57" />
      <path d="M57 19V6" stroke="#8a4b1f" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  sweet: (
    <>
      <path d="M4 82h92l-10 18H14Z" fill={INK} />
      <circle cx="50" cy="48" r="40" fill="#f59a23" />
      {[[34, 30], [54, 22], [70, 38], [46, 46], [26, 52], [62, 60], [40, 68], [78, 56]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill={MARIGOLD} />
      ))}
      <circle cx="52" cy="36" r="5" fill="#2f9e57" />
      <circle cx="33" cy="42" r="4" fill={RED} />
    </>
  ),
};

export default function Prize({ name }) {
  return (
    <svg className="prize" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      {ART[name]}
    </svg>
  );
}

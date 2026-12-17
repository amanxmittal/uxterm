import React from 'preact/compat';

const TIER = 58;

// The closed tiffin from the side. It gets shorter as tiers are lifted off.
export default function Tower({ tiers = 3 }) {
  const top = 226 - tiers * TIER;
  return (
    <svg className="tower" viewBox="0 0 170 236" aria-hidden="true" focusable="false">
      {tiers > 0 ? (
        <>
          <path d={`M50 ${top - 18}V${top - 34}q0-12 12-12h46q12 0 12 12v16`} fill="none" stroke="#55676d" strokeWidth="9" />
          <path d={`M24 ${top}q4-20 32-20h58q28 0 32 20Z`} fill="#f1f6f6" />
          {Array.from({ length: tiers }, (_, i) => (
            <g key={i} transform={`translate(0 ${top + i * TIER})`}>
              <path d="M20 5h130v37q0 14-14 14H34q-14 0-14-14Z" fill="#c3d0d3" />
              <path d="M34 12h14v37h-6q-8 0-8-8Z" fill="#f1f6f6" />
              <path d="M16 0h138v9H16Z" fill="#7d9096" />
            </g>
          ))}
          <path d={`M6 ${top - 2}h12v${tiers * TIER + 4}H6ZM152 ${top - 2}h12v${tiers * TIER + 4}h-12Z`} fill="#55676d" />
        </>
      ) : (
        <path d="M20 218h130v8H20Z" fill="#7d9096" />
      )}
    </svg>
  );
}

import React from 'preact/compat';
import { SPICES } from './spices';

// The spice tin as a small picture, for the shop window.
export default function Tin() {
  return (
    <svg className="tin-pic" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <circle cx="100" cy="100" r="98" fill="#7d9096" />
      <circle cx="100" cy="100" r="90" fill="#c3d0d3" />
      {SPICES.map(({ id, color }, i) => {
        const angle = ((i * 60 - 90) * Math.PI) / 180;
        const out = i === SPICES.length - 1 ? 0 : 58;
        const at = { cx: (100 + Math.cos(angle) * out).toFixed(1), cy: (100 + Math.sin(angle) * out).toFixed(1) };
        return (
          <React.Fragment key={id}>
            <circle {...at} r="27" fill="#f1f6f6" />
            <circle {...at} r="21" fill={color} />
          </React.Fragment>
        );
      })}
    </svg>
  );
}

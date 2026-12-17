import React from 'preact/compat';
import { DYES, MotifShape } from './Motif';

const CLOTH = '#fff8ea';

// Each product hangs from the top of a 200 x 250 box.
const CUTS = {
  scarf: {
    shape: 'M52 6h96v214H52Z',
    trim: 'M52 22h96v10H52ZM52 188h96v10H52ZM52 204h96v4H52Z',
    extra: (
      <path d="M58 220v20M70 220v20M82 220v20M94 220v20M106 220v20M118 220v20M130 220v20M142 220v20" stroke={CLOTH} strokeWidth="5" strokeLinecap="round" />
    ),
  },
  shirt: {
    shape: 'M66 6h20q14 26 28 0h20l60 54-28 34-24-18 6 162H52l6-162-24 18L6 60Z',
    trim: 'M52.3 224h95.4l.5 14H51.8ZM6 60l8-7 28 34-8 7ZM194 60l-8-7-28 34 8 7ZM84 6q16 34 32 0h7q-23 50-46 0ZM96 32h8v42h-8Z',
  },
  tablecloth: {
    shape: 'M8 6h184v160q-11.5 18-23 0-11.5 18-23 0-11.5 18-23 0-11.5 18-23 0-11.5 18-23 0-11.5 18-23 0-11.5 18-23 0-11.5 18-23 0Z',
    trim: 'M8 148h184v8H8ZM8 18h184v8H8Z',
  },
  bag: {
    shape: 'M28 84h144l-8 150H36Z',
    trim: 'M28 84h144l-.8 14H28.8Z',
    extra: <path d="M66 88q-8-82 34-82t34 82" fill="none" stroke={CLOTH} strokeWidth="11" />,
  },
};

export default function Product({ name, block, dye }) {
  const { shape, trim, extra } = CUTS[name];
  const { color } = DYES.find(({ id }) => id === dye);
  const id = `print-${name}`;
  return (
    <svg className="product" viewBox="0 0 200 250" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width="46" height="46" patternUnits="userSpaceOnUse" x="8" y="10">
          <g style={{ color }}>
            <g transform="translate(5 5) scale(0.9)"><MotifShape name={block} /></g>
            <circle cx="0" cy="0" r="3.5" fill={color} />
            <circle cx="46" cy="0" r="3.5" fill={color} />
            <circle cx="0" cy="46" r="3.5" fill={color} />
            <circle cx="46" cy="46" r="3.5" fill={color} />
          </g>
        </pattern>
      </defs>
      {extra}
      <path d={shape} fill={CLOTH} />
      {/* A new key prints the cloth again from the top. */}
      <g className="product__print" key={`${block}-${dye}`}>
        <path d={shape} fill={`url(#${id})`} />
        <path d={trim} fill={color} />
      </g>
    </svg>
  );
}

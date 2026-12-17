import React from 'preact/compat';

const turn = (n, shape) =>
  Array.from({ length: n }, (_, i) => (
    <g key={i} transform={`rotate(${(360 / n) * i} 20 20)`}>{shape}</g>
  ));

// Carved shapes in a 40 x 40 box. They take the dye from currentColor.
const SHAPES = {
  flower: (
    <>
      {turn(8, <path d="M20 14.5q-4.6-6 0-12.5 4.6 6.5 0 12.5Z" />)}
      <circle cx="20" cy="20" r="3.6" />
    </>
  ),
  paisley: (
    <>
      <path
        fillRule="evenodd"
        d="M27 2q-3 5 2 11 6 7 4 14-3 10-13 10T7 26Q7 16 16 12 25 9 27 2Zm-7 14q-8 3-8 10 0 7 8 7t8-8q0-5-4-9-2 1-4 0Z"
      />
      <path d="M20 20q5 4 0 10-5-6 0-10Z" />
      <circle cx="34.5" cy="7" r="2.2" />
      <circle cx="8" cy="9" r="2.2" />
    </>
  ),
  sun: (
    <>
      {turn(12, <path d="M20 1.5l2.3 7.5h-4.6Z" />)}
      <path fillRule="evenodd" d="M20 10.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19Zm0 4a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Z" />
      <circle cx="20" cy="20" r="2.5" />
    </>
  ),
  lattice: (
    <>
      {turn(
        4,
        <>
          <path d="M20 18l-5.5-8L20 2l5.5 8Z" />
          <circle cx="31" cy="9" r="2.4" />
        </>
      )}
    </>
  ),
};

export const BLOCKS = [
  { id: 'flower', name: 'Flower' },
  { id: 'paisley', name: 'Mango' },
  { id: 'sun', name: 'Sun' },
  { id: 'lattice', name: 'Diamond' },
];

export const DYES = [
  { id: 'indigo', name: 'Indigo', color: '#2b2f9e' },
  { id: 'madder', name: 'Red', color: '#c22f27' },
  { id: 'leaf', name: 'Green', color: '#1b7547' },
  { id: 'turmeric', name: 'Yellow', color: '#d68400' },
];

export function MotifShape({ name }) {
  return <g fill="currentColor">{SHAPES[name]}</g>;
}

export default function Motif({ name }) {
  return (
    <svg className="motif" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <MotifShape name={name} />
    </svg>
  );
}

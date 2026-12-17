import React from 'preact/compat';

export default function Jar({ color, label }) {
  return (
    <svg className="jar" viewBox="0 0 140 180" aria-hidden="true" focusable="false">
      <path d="M22 44h96q12 8 12 22v92q0 16-16 16H26q-16 0-16-16V66q0-14 12-22Z" fill="#f1f6f6" />
      <path d="M18 82q26-12 52-2t52 0v74q0 12-12 12H30q-12 0-12-12Z" fill={color} />
      <path d="M26 8h88q8 0 8 8v20q0 8-8 8H26q-8 0-8-8V16q0-8 8-8Z" fill="#7d9096" />
      <path d="M18 24h104v5H18Z" fill="#55676d" />
      {label && (
        <>
          <path d="M18 98h104v42H18Z" fill="#fff8ea" />
          <text x="70" y="127" textAnchor="middle" fontSize="25" fontWeight="700" fill="#4a0d12">{label}</text>
        </>
      )}
    </svg>
  );
}

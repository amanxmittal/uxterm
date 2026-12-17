import React from 'preact/compat';

// A range input that always starts at zero, so the slider itself is never the anchor.
export default function Slide({ label, value, max, step, onChange, text, inputRef }) {
  return (
    <input
      ref={inputRef}
      type="range"
      className="slide"
      aria-label={label}
      aria-valuetext={text}
      min="0"
      max={max}
      step={step}
      value={value}
      style={{ '--done': `${(value / max) * 100}%` }}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  );
}

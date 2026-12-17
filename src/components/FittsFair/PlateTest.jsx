import React, { useRef, useState } from 'preact/compat';

const TAPS = 10;
const WIDTHS = [
  { key: 'wide', label: 'Wide plates' },
  { key: 'narrow', label: 'Narrow plates' },
];

export default function PlateTest({ children }) {
  const [open, setOpen] = useState(false);
  const [width, setWidth] = useState('wide');
  const [taps, setTaps] = useState(0);
  const [averages, setAverages] = useState({});
  const startedAt = useRef(0);
  const pointerHandled = useRef(false);

  // The first tap starts the clock. Plates then take turns, left and right.
  const next = taps % 2;
  const finished = taps === 0 && averages[width];

  const tap = (side) => {
    if (side !== next) return;
    const now = performance.now();
    if (taps === 0) startedAt.current = now;
    if (taps + 1 < TAPS) {
      setTaps(taps + 1);
      return;
    }
    setAverages({ ...averages, [width]: (now - startedAt.current) / (TAPS - 1) });
    setTaps(0);
  };

  const longest = Math.max(600, ...Object.values(averages));
  let note = 'Start on the left plate, then go back and forth.';
  if (taps) note = `${TAPS - taps} taps to go.`;
  else if (averages.wide && averages.narrow) {
    note = averages.narrow > averages.wide
      ? 'Same distance, smaller target, slower hand.'
      : 'Your hand was just as fast on the narrow plates. Try once more.';
  } else if (finished) note = `Done. Now try the ${width === 'wide' ? 'narrow' : 'wide'} plates.`;

  return (
    <>
      <div className="test__intro">
        <div className="test__copy">{children}</div>
        <button
          type="button"
          className="btn"
          aria-expanded={open}
          aria-controls="plate-test"
          onClick={() => {
            setTaps(0);
            setOpen(!open);
          }}
        >
          {open ? 'Close the test' : 'Open the test'}
        </button>
      </div>

      <div id="plate-test" className="test__panel" hidden={!open}>
        <div className="test__controls">
          <p className="test__how">Tap the lit plate, ten taps in all, as fast as you can.</p>
          <div className="btn-row" role="group" aria-label="Plate width">
            {WIDTHS.map(({ key, label }) => (
              <button
                type="button"
                key={key}
                className={`btn ${key === width ? 'btn--solid' : ''}`}
                aria-pressed={key === width}
                onClick={() => {
                  setWidth(key);
                  setTaps(0);
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <dl className="bars">
            {WIDTHS.map(({ key, label }) => (
              <div key={key}>
                <dt>{label}</dt>
                <span className="bar" aria-hidden="true">
                  <span style={{ width: averages[key] ? `${(averages[key] / longest) * 100}%` : 0 }} />
                </span>
                <dd>{averages[key] ? `${Math.round(averages[key])} ms` : 'Not run'}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="plates">
          {[0, 1].map((side) => (
            <button
              type="button"
              key={side}
              className="metal"
              data-width={width}
              data-lit={side === next}
              aria-label={`${side ? 'Right' : 'Left'} plate${side === next ? ', your turn' : ''}`}
              onPointerDown={(e) => {
                if (e.button !== 0) return;
                pointerHandled.current = true;
                tap(side);
              }}
              onClick={() => {
                if (!pointerHandled.current) tap(side);
                pointerHandled.current = false;
              }}
            />
          ))}
          <p aria-live="polite">{note}</p>
        </div>
      </div>
    </>
  );
}

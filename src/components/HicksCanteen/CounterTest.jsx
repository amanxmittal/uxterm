import React, { useEffect, useRef, useState } from 'preact/compat';
import useFocusOnChange from './useFocusOnChange';

const COUNTS = [2, 5, 10];
const TAPS = 5;
const READY = 'Ready when you are.';

export default function CounterTest({ children }) {
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(2);
  const [phase, setPhase] = useState('idle'); // idle | wait | lit
  const [lit, setLit] = useState(-1);
  const [runs, setRuns] = useState([]);
  const [averages, setAverages] = useState({});
  const [note, setNote] = useState(READY);
  const timer = useRef(null);
  const litAt = useRef(0);
  const focusRef = useFocusOnChange(phase === 'idle');

  useEffect(() => () => clearTimeout(timer.current), []);

  const reset = () => {
    clearTimeout(timer.current);
    setPhase('idle');
    setLit(-1);
    setRuns([]);
    setNote(READY);
  };

  const arm = (message) => {
    clearTimeout(timer.current);
    setPhase('wait');
    setLit(-1);
    setNote(message);
    timer.current = setTimeout(() => {
      litAt.current = performance.now();
      setLit(Math.floor(Math.random() * count));
      setPhase('lit');
      setNote('Now!');
    }, 900 + Math.random() * 1300);
  };

  const press = (i) => {
    if (phase === 'idle') return;
    if (phase === 'wait') return arm('Too early. Wait for the light.');
    if (i !== lit) return setNote('Not that one!');

    const ms = performance.now() - litAt.current;
    const all = [...runs, ms];
    if (all.length < TAPS) {
      setRuns(all);
      return arm(`${Math.round(ms)} ms. ${TAPS - all.length} to go.`);
    }
    const mean = all.reduce((a, b) => a + b, 0) / TAPS;
    reset();
    setAverages((prev) => ({ ...prev, [count]: mean }));
    setNote(`Average: ${Math.round(mean)} ms.`);
  };

  const longest = Math.max(1200, ...Object.values(averages));

  return (
    <>
      <div className="test__intro">
        <div className="test__copy">{children}</div>
        <button
          type="button"
          className="btn"
          aria-expanded={open}
          aria-controls="counter-test"
          onClick={() => {
            reset();
            setOpen(!open);
          }}
        >
          {open ? 'Close the test' : 'Open the test'}
        </button>
      </div>

      <div id="counter-test" className="test__panel" hidden={!open}>
        <div className="test__controls">
          <p className="test__how">Tap the counter that lights up, five times. Then try with more counters.</p>
          <div className="btn-row" role="group" aria-label="Number of counters">
            {COUNTS.map((n) => (
              <button
                type="button"
                key={n}
                className={`btn btn--small ${n === count ? 'btn--solid' : ''}`}
                aria-pressed={n === count}
                onClick={() => {
                  reset();
                  setCount(n);
                }}
              >
                {n} counters
              </button>
            ))}
          </div>
          <dl className="speeds">
            {COUNTS.map((n) => (
              <div className="speed" key={n}>
                <dt>{n} counters</dt>
                <span className="bar" aria-hidden="true">
                  <span style={{ width: averages[n] ? `${(averages[n] / longest) * 100}%` : 0 }} />
                </span>
                <dd>{averages[n] ? `${Math.round(averages[n])} ms` : 'Not run'}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lamps">
          {Array.from({ length: count }, (_, i) => {
            const angle = (i / count) * 2 * Math.PI - (count === 2 ? Math.PI : Math.PI / 2);
            return (
              <button
                type="button"
                key={`${count}-${i}`}
                className="lamp"
                data-lit={i === lit}
                aria-label={`Counter ${i + 1}${i === lit ? ', ready' : ''}`}
                style={{
                  left: `${(50 + 38 * Math.cos(angle)).toFixed(3)}%`,
                  top: `${(50 + 38 * Math.sin(angle)).toFixed(3)}%`,
                }}
                onClick={() => press(i)}
              >
                {i + 1}
              </button>
            );
          })}
          <div className="lamps__centre" ref={phase === 'idle' ? null : focusRef} tabIndex={-1}>
            <p aria-live="polite">{note}</p>
            {phase === 'idle' && (
              <button type="button" className="btn btn--solid btn--small" ref={focusRef} onClick={() => arm('Wait for it…')}>
                {averages[count] ? 'Run again' : 'Start'}
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import Motif from './Motif';

const PRINTS = Array.from({ length: 12 }, (_, i) => i);

function atThatSpeed(ms) {
  const minutes = Math.max(1, Math.round(((ms / (PRINTS.length - 1)) * 1000) / 60000));
  return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`;
}

export default function HandTest({ children }) {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState('hand'); // hand, timed, printed
  const [changed, setChanged] = useState([]);
  const [time, setTime] = useState(0);
  const startedAt = useRef(0);
  const panelRef = useRef(null);

  useEffect(() => {
    if (stage !== 'hand') panelRef.current?.focus({ preventScroll: true });
  }, [stage]);

  const paint = (i) => {
    if (changed.includes(i)) return;
    // The first tap starts the clock.
    if (!changed.length) startedAt.current = performance.now();
    const next = [...changed, i];
    setChanged(next);
    if (next.length === PRINTS.length) {
      setTime(performance.now() - startedAt.current);
      setStage('timed');
    }
  };

  const restart = () => {
    setChanged([]);
    setStage('hand');
  };

  const steps = {
    hand: (
      <>
        <p className="test__how">The customer wants indigo, not red. Tap each flower to repaint it.</p>
        <p className="hand__left">{PRINTS.length - changed.length} left</p>
      </>
    ),
    timed: (
      <>
        <p className="test__how">12 changes in {(time / 1000).toFixed(1)} seconds.</p>
        <p>
          At that speed, 1,000 flowers would take about {atThatSpeed(time)}, if you never missed one. Now
          the customer wants red again.
        </p>
        <button type="button" className="btn btn--solid" onClick={() => setStage('printed')}>
          Change the dye once
        </button>
      </>
    ),
    printed: (
      <>
        <p className="test__how">One change, and every flower is red.</p>
        <p>It would be the same one change for 1,000 flowers, or for every button in your product.</p>
        <button type="button" className="btn btn--solid" onClick={restart}>Start over</button>
      </>
    ),
  };

  const isIndigo = (i) => stage !== 'printed' && changed.includes(i);

  return (
    <>
      <div className="test__intro">
        <div className="test__copy">{children}</div>
        <button type="button" className="btn" aria-expanded={open} aria-controls="hand-test" onClick={() => setOpen(!open)}>
          {open ? 'Close the test' : 'Open the test'}
        </button>
      </div>
      <div id="hand-test" className="test__panel" hidden={!open}>
        <div className="test__controls" ref={panelRef} tabIndex={-1} aria-live="polite">
          {steps[stage]}
        </div>
        <div className="sheet" data-stage={stage}>
          {PRINTS.map((i) => (
            <button
              type="button"
              key={i}
              className="sheet__print"
              data-indigo={isIndigo(i)}
              style={{ transitionDelay: stage === 'printed' ? `${i * 35}ms` : undefined }}
              aria-label={`Flower ${i + 1}, ${isIndigo(i) ? 'indigo' : 'red'}`}
              disabled={stage !== 'hand'}
              onClick={() => paint(i)}
            >
              <Motif name="flower" />
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import Slide from './Slide';

const NUMBERS = [10, 40, 85, 25, 65, 5, 95, 50];
const SLICE = 360 / NUMBERS.length;

export default function WheelTest({ children }) {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState('ready'); // ready, spinning, compare, guess, done
  const [landed, setLanded] = useState(null);
  const [turn, setTurn] = useState(0);
  const [guess, setGuess] = useState(0);
  const stepRef = useRef(null);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (stage === 'compare' || stage === 'guess' || stage === 'done') {
      stepRef.current?.focus({ preventScroll: true });
    }
  }, [stage]);

  const spin = () => {
    // Rigged like the original: it only ever stops at 10 or 65.
    const next = landed === null ? (Math.random() < 0.5 ? 10 : 65) : landed === 10 ? 65 : 10;
    const rest = -NUMBERS.indexOf(next) * SLICE;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTurn((old) => Math.ceil((old + 1080) / 360) * 360 + rest);
    setLanded(next);
    setGuess(0);
    setStage('spinning');
    timer.current = setTimeout(() => setStage('compare'), still ? 0 : 2600);
  };

  const steps = {
    ready: (
      <>
        <p className="wheel__ask">Spin the wheel, then answer one question.</p>
        <button type="button" className="btn btn--solid" onClick={spin}>Spin</button>
      </>
    ),
    spinning: <p className="wheel__ask">Round it goes…</p>,
    compare: (
      <>
        <p className="wheel__ask">
          The wheel says {landed}. What share of the countries in the United Nations are African: more than {landed}%, or less?
        </p>
        <div className="btn-row">
          <button type="button" className="btn" onClick={() => setStage('guess')}>More</button>
          <button type="button" className="btn" onClick={() => setStage('guess')}>Less</button>
        </div>
      </>
    ),
    guess: (
      <>
        <p className="wheel__ask">Now your best guess.</p>
        <p className="wheel__guess" aria-hidden="true">{guess}%</p>
        <Slide
          label="Share of United Nations countries that are African"
          value={guess}
          max={100}
          step={1}
          text={`${guess}%`}
          onChange={setGuess}
        />
        <button
          type="button"
          className="btn btn--solid"
          aria-disabled={!guess}
          onClick={() => guess && setStage('done')}
        >
          {guess ? 'Lock it in' : 'Slide to guess'}
        </button>
      </>
    ),
    done: (
      <>
        <p className="wheel__ask">You saw {landed} and guessed {guess}%.</p>
        <p>
          In the study, people who saw 10 typically guessed 25%. People who saw 65 guessed 45%. The
          wheel told them nothing, yet it moved their answers. It was rigged to stop at 10 or 65, and
          so is ours.
        </p>
        <p>The answer today is 28%: 54 of 193 countries.</p>
        <button type="button" className="btn btn--solid" onClick={() => setStage('ready')}>Start over</button>
      </>
    ),
  };

  return (
    <>
      <div className="test__intro">
        <div className="test__copy">{children}</div>
        <button type="button" className="btn" aria-expanded={open} aria-controls="wheel-test" onClick={() => setOpen(!open)}>
          {open ? 'Close the test' : 'Open the test'}
        </button>
      </div>
      <div id="wheel-test" className="test__panel" hidden={!open}>
        <div className="wheel" aria-hidden="true">
          <div className="wheel__disc" style={{ transform: `rotate(${turn}deg)` }}>
            {NUMBERS.map((n, i) => (
              <span key={n} style={{ transform: `rotate(${i * SLICE}deg)` }}>{n}</span>
            ))}
          </div>
        </div>
        <div className="test__controls" ref={stepRef} tabIndex={-1} aria-live="polite">
          {steps[stage]}
        </div>
      </div>
    </>
  );
}

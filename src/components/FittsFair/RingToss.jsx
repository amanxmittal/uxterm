import React, { useEffect, useRef, useState } from 'preact/compat';
import Prize from './Prize';
import Ring from './Ring';

// x is the position along the shelf in percent: [wide stage, narrow stage].
const PRIZES = [
  { id: 'pot', name: 'clay pot', far: true, big: true, x: [17, 17] },
  { id: 'bottle', name: 'soda bottle', far: true, big: false, x: [40, 42] },
  { id: 'drum', name: 'drum', far: true, big: true, x: [62, 67] },
  { id: 'top', name: 'spinning top', far: true, big: false, x: [85, 91] },
  { id: 'mango', name: 'mango', far: false, big: false, x: [23, 10] },
  { id: 'elephant', name: 'toy elephant', far: false, big: true, x: [38, 34] },
  { id: 'sweet', name: 'orange sweet', far: false, big: false, x: [56, 58] },
  { id: 'kettle', name: 'kettle', far: false, big: true, x: [74, 82] },
];

const GROUPS = [
  { key: 'near-big', label: 'Near and big', far: false, big: true },
  { key: 'near-small', label: 'Near and small', far: false, big: false },
  { key: 'far-big', label: 'Far and big', far: true, big: true },
  { key: 'far-small', label: 'Far and small', far: true, big: false },
];

const FIRST_ORDER = ['elephant', 'bottle', 'sweet', 'pot', 'top', 'kettle', 'drum', 'mango'];
const byId = (id) => PRIZES.find((prize) => prize.id === id);
const sec = (ms) => (ms / 1000).toFixed(2);

function shuffled(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getResult(throws, misses) {
  const rows = GROUPS.map((group) => ({
    ...group,
    // Best of two, so a slow first try while learning the game doesn't count.
    time: Math.min(
      ...throws
        .filter(({ id }) => byId(id).far === group.far && byId(id).big === group.big)
        .map(({ ms }) => ms)
    ),
  }));
  if (throws.some((t) => t.keyboard)) {
    return {
      rows: null,
      headline: 'The keyboard skips the law.',
      text: 'You jumped straight to each prize, so its size and distance made no difference. That is one reason good keyboard support helps people who find aiming hard.',
    };
  }
  const easy = rows[0].time;
  const hard = rows[3].time;
  const missText = misses ? ` You also missed ${misses === 1 ? 'once' : `${misses} times`}.` : '';
  if (hard > easy) {
    return {
      rows,
      headline: 'Far and small costs time.',
      text: `Your best throw at a near, big prize took ${sec(easy)} seconds. At a far, small one it took ${sec(hard)}. That is Fitts’s Law.${missText}`,
    };
  }
  return {
    rows,
    headline: 'You beat the stall today.',
    text: `Most people are slower at the far, small prizes. Eight throws is a small test, so it can go either way.${missText}`,
  };
}

export default function RingToss() {
  const [order, setOrder] = useState(FIRST_ORDER);
  const [throws, setThrows] = useState([]);
  const [holding, setHolding] = useState(false);
  const [misses, setMisses] = useState(0);
  const [note, setNote] = useState('');
  const stageRef = useRef(null);
  const heldRef = useRef(null);
  const ringRef = useRef(null);
  const resultRef = useRef(null);
  const pickedAt = useRef(0);
  const targetRef = useRef(null);
  const pointerHandled = useRef(false);
  const usedKeyboard = useRef(false);

  const done = throws.length === order.length;
  const target = done ? null : byId(order[throws.length]);
  const last = throws[throws.length - 1];
  const result = done ? getResult(throws, misses) : null;

  useEffect(() => {
    if (done) resultRef.current?.focus({ preventScroll: true });
    else if (usedKeyboard.current && throws.length) ringRef.current?.focus({ preventScroll: true });
  }, [throws.length, done]);

  // Acts on press, not release, because aiming ends when the finger lands.
  // Keyboards and screen readers send only a click.
  const pressable = (action) => ({
    onPointerDown: (e) => {
      if (e.button !== 0) return;
      e.stopPropagation();
      pointerHandled.current = true;
      action(e, false);
    },
    onClick: (e) => {
      if (pointerHandled.current) {
        pointerHandled.current = false;
        return;
      }
      action(e, true);
    },
  });

  const follow = (e) => {
    const held = heldRef.current;
    if (!held) return;
    const box = stageRef.current.getBoundingClientRect();
    held.style.transform = `translate(${e.clientX - box.left}px, ${e.clientY - box.top}px) translate(-50%, -50%)`;
  };

  const pickUp = (e, keyboard) => {
    usedKeyboard.current = keyboard;
    pickedAt.current = performance.now();
    setHolding(true);
    setNote('');
    if (keyboard) targetRef.current.focus({ preventScroll: true });
    else follow(e);
  };

  const miss = () => {
    if (!holding) {
      setNote('Pick up the ring first.');
      return;
    }
    setMisses(misses + 1);
    setNote('Missed! Try again.');
  };

  const toss = (prize, e, keyboard) => {
    if (!holding || prize !== target) {
      miss();
      return;
    }
    const ms = performance.now() - pickedAt.current;
    const prizeBox = e.currentTarget.getBoundingClientRect();
    const ringBox = ringRef.current.getBoundingClientRect();
    setThrows([
      ...throws,
      {
        id: prize.id,
        ms,
        keyboard,
        from: [
          ringBox.left + ringBox.width / 2 - prizeBox.left - prizeBox.width / 2,
          ringBox.top + ringBox.height / 2 - prizeBox.top - prizeBox.height / 2,
        ],
      },
    ]);
    setHolding(false);
    setNote('');
  };

  const replay = () => {
    setOrder(shuffled(FIRST_ORDER));
    setThrows([]);
    setMisses(0);
    setHolding(false);
    setNote('');
    usedKeyboard.current = false;
  };

  let message = note;
  if (!message && target) {
    if (holding) message = `Now hit the ${target.name}!`;
    else if (last) message = `${sec(last.ms)} seconds. Next, the ${target.name}.`;
    else message = `Press the ring, then hit the glowing ${target.name}. Be quick!`;
  }

  return (
    <div
      className="stall"
      ref={stageRef}
      data-holding={holding}
      onPointerMove={follow}
      onKeyDownCapture={() => {
        pointerHandled.current = false;
      }}
      onPointerDown={(e) => {
        if (e.button === 0 && holding) miss();
      }}
    >
      <div className="stall__awning" aria-hidden="true" />
      <div className="stall__bulbs" aria-hidden="true">
        {Array.from({ length: 11 }, (_, i) => <i key={i} />)}
      </div>
      <div className="stall__shelf stall__shelf--far" aria-hidden="true" />
      <div className="stall__shelf stall__shelf--near" aria-hidden="true" />

      {PRIZES.map((prize) => {
        const hit = throws.find((t) => t.id === prize.id);
        const isTarget = prize === target;
        return (
          <button
            type="button"
            key={prize.id}
            ref={isTarget ? targetRef : null}
            className="target"
            data-size={prize.big ? 'big' : 'small'}
            data-shelf={prize.far ? 'far' : 'near'}
            data-target={isTarget}
            style={{ '--x': `${prize.x[0]}%`, '--x-narrow': `${prize.x[1]}%` }}
            tabIndex={isTarget ? 0 : -1}
            aria-label={`${prize.name}${isTarget ? ', glowing' : ''}${hit ? ', won' : ''}`}
            disabled={done}
            {...pressable((e, keyboard) => toss(prize, e, keyboard))}
          >
            {isTarget && <span className="target__glow" aria-hidden="true" />}
            {hit && <Ring half="back" className="landed" />}
            <Prize name={prize.id} />
            {hit && (
              <span className="toss" aria-hidden="true" style={{ '--from-x': `${hit.from[0]}px`, '--from-y': `${hit.from[1]}px` }}>
                <Ring half="front" />
              </span>
            )}
          </button>
        );
      })}

      <div className="stall__counter">
        <p className="stall__message" aria-live="polite">{message}</p>
        <p className="stall__count">{done ? '' : `${order.length - throws.length} left`}</p>
      </div>

      {!done && (
        <button
          type="button"
          className="pickup"
          ref={ringRef}
          aria-label={holding ? 'Ring picked up' : 'Pick up the ring'}
          data-first={throws.length === 0 && !holding}
          {...pressable((e, keyboard) => !holding && pickUp(e, keyboard))}
        >
          <Ring />
        </button>
      )}

      {holding && !usedKeyboard.current && (
        <span className="held" ref={heldRef} aria-hidden="true">
          <Ring />
        </span>
      )}

      {done && (
        <div className="result" ref={resultRef} tabIndex={-1}>
          <p className="result__headline">{result.headline}</p>
          <p>{result.text}</p>
          {result.rows && (
            <dl className="bars">
              {result.rows.map((row) => (
                <div key={row.key}>
                  <dt>{row.label}</dt>
                  <span className="bar" aria-hidden="true">
                    <span style={{ width: `${(row.time / Math.max(...result.rows.map((r) => r.time))) * 100}%` }} />
                  </span>
                  <dd>{sec(row.time)} s</dd>
                </div>
              ))}
            </dl>
          )}
          <button type="button" className="btn btn--solid" onClick={replay}>Play again</button>
        </div>
      )}
    </div>
  );
}

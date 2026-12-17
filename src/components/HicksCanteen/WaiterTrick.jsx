import React, { useState } from 'preact/compat';
import { DISHES } from './dishes';
import Plate from './Plate';
import useFocusOnChange from './useFocusOnChange';

const TILES = DISHES.slice(0, 16);
const ALL = TILES.map((_, i) => i);
const names = (list) => list.map((i) => TILES[i].name).join(', ');

export default function WaiterTrick({ children }) {
  const [left, setLeft] = useState(ALL);
  const found = left.length === 1;
  const filled = found ? left : left.slice(0, left.length / 2);
  const empty = left.filter((i) => !filled.includes(i));
  const focusRef = useFocusOnChange(found);

  const answer = (yes) => setLeft(yes ? filled : empty);

  let question = 'Is your dish on a filled tile now?';
  if (left.length === 16) question = 'See for yourself. Secretly pick a dish here. Is it on a filled tile?';
  if (found) question = `${TILES[left[0]].name}! 16 dishes, and it took only 4 questions.`;

  return (
    <>
      <div className="why__copy">
        {children}
        <p className="why__question" aria-live="polite">{question}</p>
        <div className="btn-row">
          {found ? (
            <button type="button" className="btn" ref={focusRef} onClick={() => setLeft(ALL)}>
              Try another dish
            </button>
          ) : (
            <>
              <button type="button" className="btn btn--solid" ref={focusRef} onClick={() => answer(true)}>Yes</button>
              <button type="button" className="btn" onClick={() => answer(false)}>No</button>
            </>
          )}
        </div>
      </div>

      <div
        className="tiles"
        role="img"
        aria-label={found ? `Your dish is ${names(left)}` : `Filled tiles: ${names(filled)}. Empty tiles: ${names(empty)}`}
      >
        {TILES.map((dish, i) => {
          const state = filled.includes(i) ? (found ? 'found' : 'filled') : left.includes(i) ? 'empty' : 'out';
          return (
            <div className="tile" data-state={state} key={dish.name}>
              <Plate dish={dish} />
              <span className="tile__name">{dish.name}</span>
            </div>
          );
        })}
      </div>
    </>
  );
}

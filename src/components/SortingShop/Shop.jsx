import React, { useEffect, useRef, useState } from 'preact/compat';
import Grocery from './Grocery';
import { ITEMS, WAYS, match, saveSort } from './sorts';

const SHELVES = [0, 1, 2];
const NUMBERS = ['first', 'second', 'third'];

function getVerdict(shelfOf) {
  const kind = match(shelfOf, 'kind');
  const meal = match(shelfOf, 'meal');
  const best = Math.max(kind.score, meal.score);
  if (best >= 0.4 && kind.score !== meal.score) {
    const way = kind.score > meal.score ? WAYS.kind : WAYS.meal;
    const { shared } = kind.score > meal.score ? kind : meal;
    return {
      headline: `You sort like ${way.who.toLowerCase()}.`,
      text: `Like them, you mostly sort ${way.how}. Your shelves share ${shared} of their 9 pairs.`,
    };
  }
  return {
    headline: 'You have your own system.',
    text: 'You don’t sort quite like the shopkeeper or the cook. That is exactly what a card sort is for.',
  };
}

function Cabinet({ title, sub, shelfOf, names }) {
  return (
    <section className="cabinet" aria-label={title}>
      <p className="cabinet__title">
        <strong>{title}</strong> {sub}
      </p>
      {SHELVES.map((shelf) => {
        const items = ITEMS.filter((item) => shelfOf(item) === shelf);
        return (
          <div className="cabinet__shelf" key={shelf}>
            {names && <p>{names[shelf]}</p>}
            <ul aria-label={names ? names[shelf] : `Your ${NUMBERS[shelf]} shelf`}>
              {items.map((item) => (
                <li key={item.id}>
                  <Grocery name={item.id} />
                  <span className="sr-only">{item.id}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}

export default function Shop() {
  const [shelfOf, setShelfOf] = useState({});
  const [picked, setPicked] = useState(ITEMS[0].id);
  const [drag, setDrag] = useState(null);
  const [done, setDone] = useState(false);
  const press = useRef(null);
  const dragged = useRef(false);
  const resultRef = useRef(null);

  const left = ITEMS.filter((item) => shelfOf[item.id] === undefined);
  const allPlaced = left.length === 0;

  useEffect(() => {
    if (done) resultRef.current?.focus({ preventScroll: true });
  }, [done]);

  const put = (id, shelf) => {
    const next = { ...shelfOf, [id]: shelf };
    if (shelf === undefined) delete next[id];
    setShelfOf(next);
    // Hand over the next item, so sorting takes one tap each.
    const after = ITEMS.find((item) => next[item.id] === undefined);
    setPicked(after ? after.id : null);
  };

  const dragHandlers = (id) => ({
    onPointerDown: (e) => {
      if (e.button !== 0) return;
      press.current = { id, x: e.clientX, y: e.clientY };
      dragged.current = false;
      e.currentTarget.setPointerCapture?.(e.pointerId);
    },
    onPointerMove: (e) => {
      const from = press.current;
      if (!from) return;
      const x = e.clientX - from.x;
      const y = e.clientY - from.y;
      if (!dragged.current && Math.hypot(x, y) < 6) return;
      dragged.current = true;
      setPicked(id);
      setDrag({ id, x, y });
    },
    onPointerUp: (e) => {
      press.current = null;
      if (!dragged.current) return;
      setDrag(null);
      const spot = document
        .elementsFromPoint(e.clientX, e.clientY)
        // The carried item is under the pointer too, and still belongs to where it came from.
        .filter((el) => !e.currentTarget.contains(el))
        .map((el) => el.closest('[data-shelf]'))
        .find(Boolean);
      if (spot) put(id, spot.dataset.shelf === 'basket' ? undefined : Number(spot.dataset.shelf));
    },
    onPointerCancel: () => {
      press.current = null;
      setDrag(null);
    },
    onClick: () => {
      if (dragged.current) {
        dragged.current = false;
        return;
      }
      setPicked(picked === id ? null : id);
    },
  });

  const renderItem = ({ id }) => (
    <button
      type="button"
      key={id}
      className="item"
      aria-label={id}
      aria-pressed={picked === id}
      data-dragging={drag?.id === id}
      style={drag?.id === id ? { transform: `translate(${drag.x}px, ${drag.y}px) rotate(-5deg)` } : undefined}
      {...dragHandlers(id)}
    >
      <Grocery name={id} />
    </button>
  );

  if (done) {
    const verdict = getVerdict(shelfOf);
    return (
      <div className="store" ref={resultRef} tabIndex={-1}>
        <div className="store__verdict">
          <div>
            <p className="store__headline">{verdict.headline}</p>
            <p>
              {verdict.text} The shopkeeper and the cook don’t share a single pair, and both of them make
              sense.
            </p>
          </div>
          <button
            type="button"
            className="btn btn--solid"
            onClick={() => {
              setShelfOf({});
              setPicked(ITEMS[0].id);
              setDone(false);
            }}
          >
            Sort again
          </button>
        </div>
        <div className="cabinets">
          <Cabinet title="You" sub="your own way" shelfOf={(item) => shelfOf[item.id]} />
          {Object.entries(WAYS).map(([key, way]) => (
            <Cabinet key={key} title={way.who} sub={way.how} names={way.shelves} shelfOf={(item) => item[key]} />
          ))}
        </div>
      </div>
    );
  }

  let prompt = 'Pick something to move.';
  if (picked) prompt = `Where would you put the ${picked}? Tap a shelf or drag it there.`;
  else if (allPlaced) prompt = 'All sorted. Move anything you like, then finish.';

  return (
    <div className="store">
      <div className="store__counter">
        <p className="store__prompt" aria-live="polite">{prompt}</p>
        {allPlaced ? (
          <button
            type="button"
            className="btn btn--solid"
            onClick={() => {
              saveSort(shelfOf);
              setDone(true);
            }}
          >
            Compare my shelves
          </button>
        ) : (
          <p className="store__left">{left.length} left</p>
        )}
      </div>
      <div className="basket" data-shelf="basket" data-empty={allPlaced}>
        {left.map(renderItem)}
        {allPlaced && <p>The basket is empty</p>}
      </div>
      <div className="shelves">
        {SHELVES.map((shelf) => {
          const items = ITEMS.filter((item) => shelfOf[item.id] === shelf);
          return (
            <div className="shelf" data-shelf={shelf} key={shelf}>
              <button
                type="button"
                className="shelf__put"
                disabled={!picked}
                aria-label={picked ? `Put the ${picked} on the ${NUMBERS[shelf]} shelf` : `${NUMBERS[shelf]} shelf`}
                onClick={() => put(picked, shelf)}
              />
              {items.map(renderItem)}
            </div>
          );
        })}
      </div>
    </div>
  );
}

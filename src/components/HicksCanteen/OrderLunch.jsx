import React, { useEffect, useRef, useState } from 'preact/compat';
import { DISHES } from './dishes';
import Plate from './Plate';
import useFocusOnChange from './useFocusOnChange';

const SIZES = [3, 8, 24];
const sec = (ms) => (ms / 1000).toFixed(1);

function getMessage({ picked, times, size, todo }) {
  if (!picked) {
    return {
      headline: 'You are hungry and the queue is moving.',
      sub: 'Open the menu and tap what you would eat. We will time your choice.',
      action: 'Open the menu',
    };
  }
  if (todo) {
    return {
      headline: `${picked.name}, in ${sec(times[size])} seconds.`,
      sub: todo === 8 ? 'Good choice. Now the same thing with a longer menu.' : 'One more. This is the full menu.',
      action: `Try ${todo} dishes`,
    };
  }
  if (times[24] > times[3]) {
    return {
      headline: 'More dishes, slower lunch.',
      sub: `You took ${sec(times[3])} seconds with 3 dishes and ${sec(times[24])} with 24. Part of that is reading. The rest is deciding, and that is Hick’s Law.`,
      action: 'Order again',
    };
  }
  return {
    headline: 'You beat the menu today.',
    sub: 'People usually slow down as the menu grows. One quick try can go either way.',
    action: 'Order again',
  };
}

export default function OrderLunch() {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState(0);
  const [times, setTimes] = useState({});
  const [picked, setPicked] = useState(null);
  const startedAt = useRef(0);
  const stageRef = useRef(null);
  const focusRef = useFocusOnChange(open);

  const todo = SIZES.find((n) => !times[n]);
  const message = getMessage({ picked, times, size, todo });
  const done = SIZES.filter((n) => times[n]);
  const longest = Math.max(3000, ...done.map((n) => times[n]));

  // The stage changes height, so keep its top in view (long menus on phones).
  useEffect(() => {
    const stage = stageRef.current;
    if (!size || !stage) return;
    const top = stage.getBoundingClientRect().top;
    if (top < 68 || top > window.innerHeight * 0.4) {
      stage.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
    if (open) startedAt.current = performance.now();
  }, [open, size]);

  const openMenu = () => {
    if (!todo) {
      setTimes({});
      setPicked(null);
    }
    setSize(todo || SIZES[0]);
    setOpen(true);
  };

  const pick = (dish) => {
    const ms = performance.now() - startedAt.current;
    setTimes((prev) => ({ ...prev, [size]: ms }));
    setPicked(dish);
    setOpen(false);
  };

  return (
    <>
      <div className="stage" ref={stageRef}>
        {open ? (
          <div className="menu" data-size={size} ref={focusRef} tabIndex={-1} role="group" aria-label={`Menu with ${size} dishes`}>
            {DISHES.slice(0, size).map((dish, i) => (
              <button type="button" className="dish" key={dish.name} onClick={() => pick(dish)}>
                <span className="dish__plate land" style={{ animationDelay: `${i * (size === 3 ? 70 : 14)}ms` }}>
                  <Plate dish={dish} />
                </span>
                <span>
                  <span className="dish__name">{dish.name}</span>
                  <span className="dish__what">{dish.what}</span>
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="order" ref={focusRef} tabIndex={-1}>
            {picked && (
              <span className="order__plate land">
                <Plate dish={picked} />
              </span>
            )}
            <p className="order__headline">{message.headline}</p>
            <p className="order__sub">{message.sub}</p>
            <button type="button" className="btn btn--solid" onClick={openMenu}>
              {message.action}
            </button>
          </div>
        )}
      </div>

      {done.length > 0 && (
        <dl className="times">
          {done.map((n) => (
            <div className="time" key={n}>
              <dt>{n} dishes</dt>
              <dd>{sec(times[n])} s</dd>
              <span className="bar" aria-hidden="true">
                <span style={{ width: `${(times[n] / longest) * 100}%` }} />
              </span>
            </div>
          ))}
        </dl>
      )}
    </>
  );
}

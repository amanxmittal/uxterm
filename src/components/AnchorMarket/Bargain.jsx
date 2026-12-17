import React, { useEffect, useRef, useState } from 'preact/compat';
import Goods from './Goods';
import Slide from './Slide';

// "usual" is our own estimate for a simple handmade piece, in rupees.
const GOODS = [
  { id: 'rug', name: 'cotton rug', usual: 2400, high: 6800, low: 850, step: 50 },
  { id: 'shoes', name: 'pair of shoes', usual: 800, high: 2300, low: 280, step: 20 },
  { id: 'lamp', name: 'brass lamp', usual: 900, high: 2600, low: 300, step: 20 },
  { id: 'scarf', name: 'printed scarf', usual: 600, high: 1700, low: 200, step: 10 },
];
const SCALE = 3.5;

const rupees = (n) => `₹${n.toLocaleString('en-IN')}`;
const average = (list) => list.reduce((a, b) => a + b, 0) / list.length;
const compare = (ratio) => {
  const gap = Math.round((ratio - 1) * 100);
  if (Math.abs(gap) < 5) return 'about the same as the usual price';
  return `${Math.abs(gap)}% ${gap > 0 ? 'above' : 'below'} the usual price`;
};

function getVerdict(deals) {
  const ratio = (high) =>
    average(deals.filter((deal) => deal.startedHigh === high).map((deal) => deal.guess / deal.item.usual));
  const high = ratio(true);
  const low = ratio(false);
  const facts = `When the seller started high, your fair prices were ${compare(high)}. When the seller started low, they were ${compare(low)}.`;
  if (high > low * 1.1) return { headline: 'The first price pulled you.', text: facts };
  return {
    headline: 'You held your ground.',
    text: `${facts} Most people drift toward the first price. Four guesses is a small test, so it can go either way.`,
  };
}

export default function Bargain() {
  // Alternates high and low first prices. Playing again swaps them.
  const [highFirst, setHighFirst] = useState(true);
  const [deals, setDeals] = useState([]);
  const [guess, setGuess] = useState(0);
  const slideRef = useRef(null);
  const resultRef = useRef(null);
  const started = useRef(false);

  const done = deals.length === GOODS.length;
  const item = GOODS[deals.length];
  const startedHigh = (deals.length % 2 === 0) === highFirst;
  const asking = item && (startedHigh ? item.high : item.low);
  const verdict = done ? getVerdict(deals) : null;

  useEffect(() => {
    if (!started.current) return;
    (done ? resultRef : slideRef).current?.focus({ preventScroll: true });
  }, [deals.length, done]);

  const settle = (e) => {
    e.preventDefault();
    if (!guess) return;
    started.current = true;
    setDeals([...deals, { item, asking, startedHigh, guess }]);
    setGuess(0);
  };

  const replay = () => {
    setHighFirst(!highFirst);
    setDeals([]);
  };

  return (
    <div className="shop">
      <div className="shop__garland" aria-hidden="true" />
      {done ? (
        <div className="verdict" ref={resultRef} tabIndex={-1}>
          <div className="verdict__copy">
            <p className="verdict__headline">{verdict.headline}</p>
            <p>{verdict.text}</p>
            <button type="button" className="btn btn--solid" onClick={replay}>
              Swap the prices and try again
            </button>
          </div>
          <div className="ledger">
            <p className="ledger__key">
              <span className="mark mark--ask" aria-hidden="true" /> Seller
              <span className="mark mark--you" aria-hidden="true" /> You
              <span className="mark mark--usual" aria-hidden="true" /> Usual price
            </p>
            <ul>
              {deals.map((deal) => {
                const place = (n) => Math.min(n / deal.item.usual / SCALE, 1) * 100;
                const ask = place(deal.asking);
                const you = place(deal.guess);
                return (
                  <li key={deal.item.id}>
                    <span className="ledger__name">{deal.item.name}</span>
                    <span className="ledger__prices">
                      Seller {rupees(deal.asking)}, you {rupees(deal.guess)}, usual {rupees(deal.item.usual)}
                    </span>
                    <span className="ledger__line" aria-hidden="true">
                      <span className="mark mark--usual" style={{ left: `${100 / SCALE}%` }} />
                      <span
                        className="ledger__pull"
                        style={{ left: `${Math.min(ask, you)}%`, width: `${Math.abs(ask - you)}%` }}
                      />
                      <span className="mark mark--ask" style={{ left: `${ask}%` }} />
                      <span className="mark mark--you" style={{ left: `${you}%` }} />
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="ledger__note">Usual prices are our own estimates for simple handmade pieces.</p>
          </div>
        </div>
      ) : (
        <form className="deal" onSubmit={settle}>
          <div className="deal__goods" key={item.id}>
            <Goods name={item.id} />
            <p className="tag">
              <span className="tag__says">Seller says</span>
              <span className="tag__price">{rupees(asking)}</span>
            </p>
          </div>
          <div className="deal__offer">
            <p className="deal__question" aria-live="polite">
              <span className="sr-only">The seller asks {rupees(asking)}. </span>
              What is a fair price for this {item.name}?
            </p>
            <p className="deal__guess" aria-hidden="true">{rupees(guess)}</p>
            <Slide
              inputRef={slideRef}
              label={`Fair price for the ${item.name}`}
              value={guess}
              max={item.usual * SCALE}
              step={item.step}
              text={rupees(guess)}
              onChange={setGuess}
            />
            <div className="deal__end">
              <button type="submit" className="btn btn--solid" aria-disabled={!guess}>
                {guess ? 'That’s fair' : 'Slide to set a price'}
              </button>
              <p>
                {deals.length === 0 ? 'New to rupees? Good, just guess.' : `${GOODS.length - deals.length} left`}
              </p>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

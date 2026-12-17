import React, { useEffect, useRef, useState } from 'preact/compat';
import Parrot from './Parrot';

const ROUND = 8;
const HEADER = 84; // the sticky header, plus a little air

const shuffle = (list) => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

/** cards: [{ answer, wrong, situation, why, topics }], names: { slug: title }, topics: [{ slug, name }] */
export default function ParrotCards({ cards, names, topics, children }) {
  const [topic, setTopic] = useState('all');
  const [round, setRound] = useState([]);
  const [turn, setTurn] = useState(-1); // -1 before the first card, round.length when finished
  const [picked, setPicked] = useState(null);
  const [missed, setMissed] = useState([]);
  const seen = useRef(new Set());
  const focusRef = useRef(null);
  const dealRef = useRef(null);

  // "Practise this topic" links arrive with a topic slug, or a name on older links.
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get('topic');
    const match = topics.find(({ slug, name }) => asked === slug || asked === name);
    if (match) setTopic(match.slug);
  }, []);

  useEffect(() => {
    if (turn < 0) return;
    focusRef.current?.focus({ preventScroll: true });
    // On a phone the next question can start above the screen, and the answer below it.
    if (picked) {
      focusRef.current.scrollIntoView({ block: 'nearest' });
    } else {
      const { top } = dealRef.current.getBoundingClientRect();
      if (top < HEADER) window.scrollBy({ top: top - HEADER });
    }
  }, [turn, picked]);

  const start = () => {
    const pool = cards.filter((card) => topic === 'all' || card.topics.includes(topic));
    const fresh = shuffle(pool.filter((card) => !seen.current.has(card.answer)));
    const again = shuffle(pool.filter((card) => seen.current.has(card.answer)));
    const next = [...fresh, ...again].slice(0, ROUND);
    next.forEach((card) => seen.current.add(card.answer));
    setRound(next.map((card) => ({ ...card, options: shuffle([card.answer, ...card.wrong]) })));
    setPicked(null);
    setMissed([]);
    setTurn(0);
  };

  const card = round[turn];
  const right = card && picked === card.answer;
  const finished = turn >= 0 && turn === round.length;

  const pick = (slug) => {
    if (picked) return;
    setPicked(slug);
    if (slug !== card.answer) setMissed([...missed, card]);
  };

  const next = () => {
    setPicked(null);
    setTurn(turn + 1);
  };

  const topicPicker = (
    <label className="deal__topic">
      Topic
      <select value={topic} onChange={(e) => setTopic(e.target.value)}>
        <option value="all">Everything</option>
        {topics.map(({ slug, name }) => (
          <option key={slug} value={slug}>{name}</option>
        ))}
      </select>
    </label>
  );

  let mood = 'idle';
  if (picked) mood = right ? 'happy' : 'puzzled';
  else if (card) mood = turn % 2 ? 'pick-b' : 'pick-a'; // two names, so the dip replays on every card

  return (
    <>
      <div className="stand">
        {children}
        <Parrot mood={mood} />
      </div>

      <div className="deal" ref={dealRef}>
        {turn === -1 && (
          <div className="card card--start">
            <p>
              The parrot picks a card with an everyday situation. You pick the idea behind it.
            </p>
            {topicPicker}
            <button type="button" className="card__go" onClick={start}>Pick a card</button>
          </div>
        )}

        {card && (
          <div className="card" key={turn}>
            <p className="card__count">Card {turn + 1} of {round.length}</p>
            <h2 ref={picked ? null : focusRef} tabIndex={-1}>{card.situation}</h2>
            <div className="card__options" role="group" aria-label="Which idea explains this?">
              {card.options.map((slug) => (
                <button
                  type="button"
                  key={slug}
                  aria-disabled={Boolean(picked)}
                  data-state={picked ? (slug === card.answer ? 'right' : slug === picked ? 'wrong' : 'rest') : undefined}
                  onClick={() => pick(slug)}
                >
                  {names[slug]}
                  {picked && slug === card.answer && <span>Right answer</span>}
                  {picked === slug && !right && <span>Your pick</span>}
                </button>
              ))}
            </div>
            {picked && (
              <div className="card__answer" ref={focusRef} tabIndex={-1}>
                <p>
                  <strong>{right ? 'Yes.' : 'Not this time.'}</strong> {card.why}{' '}
                  <a href={`/${card.answer}`}>Read about it</a>
                </p>
                <button type="button" className="card__go" onClick={next}>
                  {turn + 1 === round.length ? 'See how you did' : 'Next card'}
                </button>
              </div>
            )}
          </div>
        )}

        {finished && (
          <div className="card" key="end">
            <h2 ref={focusRef} tabIndex={-1}>
              {missed.length ? `You got ${round.length - missed.length} of ${round.length}.` : `All ${round.length} right.`}
            </h2>
            {missed.length > 0 && (
              <>
                <p>Worth another look:</p>
                <ul className="card__missed">
                  {missed.map(({ answer, why }) => (
                    <li key={answer}>
                      <a href={`/${answer}`}>{names[answer]}</a>
                      <span>{why}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {topicPicker}
            <button type="button" className="card__go" onClick={start}>Pick {ROUND} more</button>
          </div>
        )}
      </div>
    </>
  );
}

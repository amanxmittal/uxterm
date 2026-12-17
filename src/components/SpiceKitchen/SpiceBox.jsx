import React, { useEffect, useRef, useState } from 'preact/compat';
import Powder from './Powder';
import { SPICES, pickRecipe, shuffle } from './spices';
import useFocusOnChange from '../HicksCanteen/useFocusOnChange';

const ROUND = 5;
const right = (picks) => picks.filter(({ asked, got }) => asked.id === got.id).length;
const seconds = (ms) => `${(ms / 1000).toFixed(1)} seconds`;

function getVerdict(memory, names) {
  if (names.right > memory.right) {
    return ['The names did the remembering.', 'You had never seen the bowls in that order, and it didn’t matter. You only had to read.'];
  }
  if (names.right === memory.right && names.time < memory.time * 0.9) {
    return ['Same score, less work.', 'You remembered well, but the names got you there faster, even after the bowls moved.'];
  }
  return [
    'You have a good memory.',
    'It’s only seven bowls, and you had just seen them. Would you still know them next month? With names on, you wouldn’t have to.',
  ];
}

function Pot({ picks }) {
  return (
    <svg className="pot" viewBox="0 0 140 110" aria-hidden="true" focusable="false">
      <path d="M2 44h22v12H2ZM116 44h22v12h-22Z" fill="#55676d" />
      <path d="M14 34h112v44q0 28-28 28H42q-28 0-28-28Z" fill="#7d9096" />
      <ellipse cx="70" cy="34" rx="56" ry="20" fill="#f1f6f6" />
      <ellipse cx="70" cy="36" rx="48" ry="15" fill="#f2c14e" />
      {picks.map(({ got }, i) => (
        <ellipse key={i} className="pot__spoon" cx={[48, 88, 68, 102, 34][i]} cy={[32, 31, 42, 39, 39][i]} rx="11" ry="4.5" fill={got.color} />
      ))}
    </svg>
  );
}

function Score({ name, result }) {
  return (
    <li>
      <span className="score__name">{name}</span>
      <span className="score__dots" aria-hidden="true">
        {result.picks.map(({ asked, got }, i) => <span key={i} data-right={asked.id === got.id} />)}
      </span>
      <span className="score__text">{result.right} of {ROUND} right, {seconds(result.time)}</span>
    </li>
  );
}

export default function SpiceBox({ children }) {
  const [stage, setStage] = useState('look'); // look, memory, reveal, names, done
  const [bowls, setBowls] = useState(SPICES);
  const [recipe, setRecipe] = useState([]);
  const [picks, setPicks] = useState([]);
  const [results, setResults] = useState({});
  const startedAt = useRef(0);
  const panelRef = useFocusOnChange(stage);
  const first = useRef(true);

  // On a phone the instructions may have scrolled away by the time a round ends.
  useEffect(() => {
    if (first.current) first.current = false;
    else panelRef.current.scrollIntoView({ block: window.innerWidth < 900 ? 'start' : 'nearest', behavior: 'instant' });
  }, [stage]);

  const playing = stage === 'memory' || stage === 'names';
  const named = stage !== 'memory';
  const asked = recipe[picks.length];

  const cook = (round) => {
    if (round === 'names') setBowls(shuffle(bowls));
    setRecipe(pickRecipe());
    setPicks([]);
    setStage(round);
    startedAt.current = performance.now();
  };

  const add = (got) => {
    if (!asked) return;
    const next = [...picks, { asked, got }];
    setPicks(next);
    if (next.length < ROUND) return;
    const time = performance.now() - startedAt.current;
    setResults({ ...results, [stage]: { picks: next, right: right(next), time } });
    setStage(stage === 'memory' ? 'reveal' : 'done');
  };

  const again = () => {
    setBowls(shuffle(bowls));
    setPicks([]);
    setStage('look');
  };

  const wrong = stage === 'reveal' ? picks.filter((p) => p.asked.id !== p.got.id) : [];
  const verdict = stage === 'done' ? getVerdict(results.memory, results.names) : null;

  return (
    <div className="cook" data-stage={stage}>
      <div className="cook__copy">{children}</div>

      <div className="cook__panel" ref={panelRef} tabIndex={-1} data-playing={playing}>
        {stage === 'look' && (
          <>
            <p className="cook__say">Look at the seven spices for as long as you like. Then cook without the names.</p>
            <button type="button" className="btn btn--solid" onClick={() => cook('memory')}>Take the names off</button>
          </>
        )}
        {playing && (
          <>
            <Pot picks={picks} />
            <p className="cook__ask" aria-live="polite">
              <span>Spoon {picks.length + 1} of {ROUND}</span>
              Add the <strong>{asked.name.toLowerCase()}</strong>
            </p>
          </>
        )}
        {stage === 'reveal' && (
          <>
            <p className="cook__headline">
              {wrong.length ? `You got ${results.memory.right} of ${ROUND} right.` : 'All five right, from memory.'}
            </p>
            {wrong.length > 0 && (
              <ul className="cook__wrong">
                {wrong.map((p) => (
                  <li key={p.asked.id}>You wanted {p.asked.name.toLowerCase()} and added {p.got.name.toLowerCase()}.</li>
                ))}
              </ul>
            )}
            <p>Now cook with the names on. We’ll move the bowls, so your memory can’t help.</p>
            <button type="button" className="btn btn--solid" onClick={() => cook('names')}>Cook with the names on</button>
          </>
        )}
        {stage === 'done' && (
          <>
            <p className="cook__headline">{verdict[0]}</p>
            <ul className="score">
              <Score name="From memory" result={results.memory} />
              <Score name="Names on" result={results.names} />
            </ul>
            <p>{verdict[1]}</p>
            <button type="button" className="btn btn--solid" onClick={again}>Cook again</button>
          </>
        )}
      </div>

      <ul className="tin" aria-label="Spice tin">
        {bowls.map((spice, i) => (
          <li key={spice.id} className="tin__spot" style={{ '--turn': `${i * 60 - 90}deg` }}>
            {playing ? (
              <button
                type="button"
                className="bowl"
                aria-label={named ? spice.name : `${spice.look} powder, bowl ${i + 1}`}
                onClick={() => add(spice)}
              >
                <Powder color={spice.color} />
                {named && <span className="bowl__name">{spice.name}</span>}
              </button>
            ) : (
              <div className="bowl">
                <Powder color={spice.color} />
                <span className="bowl__name">{spice.name}</span>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

import React, { useEffect, useRef, useState } from 'preact/compat';
import Dish from './Dish';
import Tower from './Tower';
import useFocusOnChange from '../HicksCanteen/useFocusOnChange';

const DISHES = { rice: 'Rice and lentils', vegetables: 'Vegetables', sweet: 'Sweet' };
const WEEK = [
  { day: 'Monday', wants: ['rice'] },
  { day: 'Tuesday', wants: ['rice'] },
  { day: 'Wednesday', wants: ['rice', 'vegetables'] },
  { day: 'Thursday', wants: ['rice', 'sweet'] },
];
const KITCHEN = ['sweet', 'vegetables', 'rice']; // top to bottom

const deepest = (tiers, wants) => Math.max(...wants.map((id) => tiers.indexOf(id))) + 1;
const weekOf = (tiers) => WEEK.map(({ wants }) => deepest(tiers, wants));
const sum = (list) => list.reduce((a, b) => a + b, 0);
const KITCHEN_TOTAL = sum(weekOf(KITCHEN));

function getVerdict(tiers) {
  const last = DISHES[tiers[2]].toLowerCase();
  if (tiers[0] === 'rice') {
    return [
      'Everyday food on top.',
      `Meera still lifts all three tiers for the ${last}, but only once a week. The common thing is quick, and nothing is missing. That’s progressive disclosure.`,
    ];
  }
  if (tiers[1] === 'rice') {
    return ['Better, but not there yet.', 'Meera wants rice and lentils every day, and has to lift something else out of the way each time.'];
  }
  return ['As much work as before.', 'The food Meera eats every day is still at the bottom, under two things eaten once a week.'];
}

function Week({ name, lifts }) {
  return (
    <li>
      <span className="lifts__name">{name}</span>
      <span className="lifts__total">{sum(lifts)} lifts</span>
      <span className="lifts__days" aria-hidden="true">
        {lifts.map((n, day) => (
          <span key={WEEK[day].day}>{Array.from({ length: n }, (_, i) => <i key={i} />)}</span>
        ))}
      </span>
    </li>
  );
}

export default function Lunch({ children }) {
  const [stage, setStage] = useState('kitchen'); // kitchen, pack, yours, done
  const [mine, setMine] = useState([]);
  const [day, setDay] = useState(0);
  const [lifted, setLifted] = useState(0);
  const timer = useRef(0);
  const panelRef = useFocusOnChange(stage);
  const first = useRef(true);

  useEffect(() => () => clearTimeout(timer.current), []);

  // On a phone the instructions may have scrolled away when a step ends.
  useEffect(() => {
    if (first.current) first.current = false;
    else panelRef.current.scrollIntoView({ block: window.innerWidth < 900 ? 'start' : 'nearest', behavior: 'instant' });
  }, [stage]);

  const eating = stage === 'kitchen' || stage === 'yours';
  const tiers = stage === 'kitchen' ? KITCHEN : mine;
  const { day: today, wants } = WEEK[day];
  const found = eating && lifted === deepest(tiers, wants);

  const lift = () => {
    if (found) return;
    const next = lifted + 1;
    setLifted(next);
    // On a phone, bring the whole lunch on screen with the first lift.
    if (window.innerWidth < 900 && !day && next === 1) panelRef.current.scrollIntoView({ block: 'start' });
    if (next < deepest(tiers, wants)) return;
    // A short look at lunch, then the next day.
    timer.current = setTimeout(() => {
      setLifted(0);
      if (day < WEEK.length - 1) setDay(day + 1);
      else {
        setDay(0);
        setStage(stage === 'kitchen' ? 'pack' : 'done');
      }
    }, 900);
  };

  const pack = (id) => {
    const next = [...mine, id];
    if (next.length < 2) {
      setMine(next);
      // The button just pressed is gone, so move on to the next question.
      panelRef.current.focus({ preventScroll: true });
      return;
    }
    setMine([...next, KITCHEN.find((dish) => !next.includes(dish))]);
    setStage('yours');
  };

  const verdict = stage === 'done' ? getVerdict(mine) : null;

  return (
    <div className="lunch" data-stage={stage}>
      <div className="lunch__copy">{children}</div>

      <div className="lunch__panel" ref={panelRef} tabIndex={-1}>
        {eating && (
          <>
            <p className="lunch__how">
              {stage === 'kitchen' ? 'Meera is hungry. Lift the tiers until you find the right food.' : 'Now the same week, packed your way.'}
            </p>
            <p className="lunch__ask" aria-live="polite">
              <span>{today}</span> Find the {wants.map((id, i) => (
                <React.Fragment key={id}>{i > 0 && ' and the '}<strong>{DISHES[id].toLowerCase()}</strong></React.Fragment>
              ))}
            </p>
          </>
        )}
        {stage === 'pack' && (
          <>
            <p className="lunch__headline">{KITCHEN_TOTAL} lifts in four days. Pack it better.</p>
            <p>Meera eats rice and lentils every day, vegetables once and a sweet once.</p>
            <p className="lunch__question" aria-live="polite">{mine.length ? 'What goes in the middle?' : 'What goes on top?'}</p>
          </>
        )}
        {stage === 'done' && (
          <>
            <p className="lunch__headline">{verdict[0]}</p>
            <ul className="lifts">
              <Week name="The kitchen’s way" lifts={weekOf(KITCHEN)} />
              <Week name="Your way" lifts={weekOf(mine)} />
            </ul>
            <p>{verdict[1]}</p>
            <button type="button" className="btn btn--solid" onClick={() => { setMine([]); setStage('pack'); }}>Pack it again</button>
          </>
        )}
      </div>

      <div className="table">
        {eating && (
          <>
            <button type="button" className="table__tiffin" aria-disabled={found} onClick={lift}>
              <Tower tiers={3 - lifted} />
              <span className="btn btn--solid">{found ? 'Lunch is ready' : 'Lift a tier'}</span>
            </button>
            <ul className="table__open" aria-live="polite" aria-label="On the table">
              {tiers.slice(0, lifted).map((id) => (
                <li key={id} data-wanted={wants.includes(id)}>
                  <Dish name={id} />
                  <span>{DISHES[id]}{!wants.includes(id) && <em>, not needed</em>}</span>
                </li>
              ))}
            </ul>
          </>
        )}
        {stage === 'pack' && (
          <>
            <ol className="packed" aria-label="Your tiffin, from the top">
              {['Top', 'Middle', 'Bottom'].map((place, i) => (
                <li key={place}>{mine[i] ? <><Dish name={mine[i]} /><span>{DISHES[mine[i]]}</span></> : <span>{place}</span>}</li>
              ))}
            </ol>
            <ul className="choices" aria-label="Dishes to pack">
              {['vegetables', 'sweet', 'rice'].filter((id) => !mine.includes(id)).map((id) => (
                <li key={id}>
                  <button type="button" onClick={() => pack(id)}><Dish name={id} />{DISHES[id]}</button>
                </li>
              ))}
            </ul>
          </>
        )}
        {stage === 'done' && (
          <ol className="packed packed--done" aria-label="Your tiffin, from the top">
            {mine.map((id) => <li key={id}><Dish name={id} /><span>{DISHES[id]}</span></li>)}
          </ol>
        )}
      </div>
    </div>
  );
}

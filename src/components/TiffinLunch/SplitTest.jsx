import React, { useState } from 'preact/compat';
import useFocusOnChange from '../HicksCanteen/useFocusOnChange';

const PARTS = [
  { name: 'Where from, and where to', first: true, why: 'Nobody can search without them.' },
  { name: 'Cabin class', first: false, why: 'Most people fly economy. Start there, and let the others change it.' },
  { name: 'The fee for a checked bag', first: true, why: 'Not everyone pays it, but a cost belongs in the open.' },
  { name: 'A box for a voucher code', first: false, why: 'Few people have one. A small link is enough.' },
  { name: 'A note that the ticket can’t be refunded', first: true, why: 'It’s a risk. People must see it before they pay.' },
];

export default function SplitTest({ children }) {
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(0);
  const [answers, setAnswers] = useState([]);
  const part = PARTS[at];
  const answered = answers.length > at;
  const done = at === PARTS.length;
  const stepRef = useFocusOnChange(`${at} ${answered}`);
  const agreed = answers.filter((first, i) => first === PARTS[i].first).length;

  return (
    <>
      <div className="test__intro">
        <div className="test__copy">{children}</div>
        <button type="button" className="btn" aria-expanded={open} aria-controls="split-test" onClick={() => setOpen(!open)}>
          {open ? 'Close the test' : 'Open the test'}
        </button>
      </div>
      <div id="split-test" className="test__panel" hidden={!open}>
        <div className="test__controls" ref={stepRef} tabIndex={-1}>
          {done ? (
            <>
              <p className="test__how">We agree on {agreed} of {PARTS.length}.</p>
              <p>How often something is used isn’t the only test. Costs and risks go first, even if few people ask about them.</p>
              <button type="button" className="btn btn--solid" onClick={() => { setAnswers([]); setAt(0); }}>Start over</button>
            </>
          ) : (
            <>
              <p className="test__how"><span>{at + 1} of {PARTS.length}</span>{part.name}</p>
              {answered ? (
                <>
                  <p><strong>{part.first ? 'Show it first.' : 'One step away.'}</strong> {part.why}</p>
                  <button type="button" className="btn btn--solid" onClick={() => setAt(at + 1)}>
                    {at === PARTS.length - 1 ? 'See the screen' : 'Next'}
                  </button>
                </>
              ) : (
                <div className="btn-row">
                  <button type="button" className="btn" onClick={() => setAnswers([...answers, true])}>Show it first</button>
                  <button type="button" className="btn" onClick={() => setAnswers([...answers, false])}>One step away</button>
                </div>
              )}
            </>
          )}
        </div>
        <div className="screens">
          {[['On the first screen', true], ['One step away', false]].map(([title, first]) => (
            <div key={title}>
              <h3>{title}</h3>
              <ul>
                {PARTS.slice(0, answers.length).filter((p) => p.first === first).map((p) => <li key={p.name}>{p.name}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

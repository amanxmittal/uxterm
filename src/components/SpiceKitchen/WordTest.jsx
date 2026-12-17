import React, { useState } from 'preact/compat';
import { shuffle } from './spices';
import useFocusOnChange from '../HicksCanteen/useFocusOnChange';

const SHOWN = ['river', 'candle', 'ladder', 'pepper', 'window', 'blanket', 'mirror', 'garden', 'ticket', 'spoon', 'cloud', 'piano'];
const EXTRA = ['bridge', 'hammer', 'lemon', 'carpet', 'teapot', 'island', 'letter', 'forest', 'jacket', 'wheel', 'coin', 'stairs'];

// Counts each word once, and forgives capitals and plurals.
const countRemembered = (text) => {
  const typed = new Set(text.toLowerCase().split(/[^a-z]+/).map((word) => word.replace(/s$/, '')));
  return SHOWN.filter((word) => typed.has(word)).length;
};

export default function WordTest({ children }) {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState('read'); // read, type, pick, done
  const [text, setText] = useState('');
  const [tiles, setTiles] = useState([]);
  const [picked, setPicked] = useState([]);
  const panelRef = useFocusOnChange(stage);

  const remembered = countRemembered(text);
  const hits = picked.filter((word) => SHOWN.includes(word)).length;
  const misses = picked.length - hits;

  const toggle = (word) => setPicked(picked.includes(word) ? picked.filter((w) => w !== word) : [...picked, word]);

  const restart = () => {
    setText('');
    setPicked([]);
    setStage('read');
  };

  return (
    <>
      <div className="test__intro">
        <div className="test__copy">{children}</div>
        <button type="button" className="btn" aria-expanded={open} aria-controls="word-test" onClick={() => setOpen(!open)}>
          {open ? 'Close the test' : 'Open the test'}
        </button>
      </div>
      <div id="word-test" className="test__panel" hidden={!open}>
        <div className="test__controls" ref={panelRef} tabIndex={-1}>
          {stage === 'read' && (
            <>
              <p className="test__how">Read these 12 words once, slowly. Then hide them.</p>
              <button type="button" className="btn btn--solid" onClick={() => setStage('type')}>Hide the words</button>
            </>
          )}
          {stage === 'type' && (
            <>
              <p className="test__how">Which words were there? Type all you remember, in any order.</p>
              <button
                type="button"
                className="btn btn--solid"
                onClick={() => {
                  setTiles(shuffle([...SHOWN, ...EXTRA]));
                  setStage('pick');
                }}
              >
                That’s all I remember
              </button>
            </>
          )}
          {stage === 'pick' && (
            <>
              <p className="test__how">Now pick the words you saw. Half of these are new.</p>
              <p className="words__count">{picked.length} picked</p>
              <button type="button" className="btn btn--solid" aria-disabled={!picked.length} onClick={() => picked.length && setStage('done')}>
                Check my words
              </button>
            </>
          )}
          {stage === 'done' && (
            <>
              <p className="test__how">
                You typed {remembered} of 12. You picked {hits} of 12
                {misses > 0 && `, plus ${misses} that ${misses === 1 ? 'wasn’t' : 'weren’t'} there`}.
              </p>
              <p>
                Most people pick more than they can type. In a 1967 study by Roger Shepard, people looked through 540 words. Shown
                an old word beside a new one, they chose the old one about nine times in ten.
              </p>
              <button type="button" className="btn btn--solid" onClick={restart}>Start over</button>
            </>
          )}
        </div>

        {stage === 'type' ? (
          <label className="words__type">
            Words you remember
            <textarea rows="6" value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" autoCapitalize="none" spellCheck="false" />
          </label>
        ) : (
          <ul className="words" aria-label={stage === 'pick' ? 'Words to pick from' : 'The words you read'}>
            {(stage === 'pick' ? tiles : SHOWN).map((word) => (
              <li key={word}>
                {stage === 'pick' ? (
                  <button type="button" aria-pressed={picked.includes(word)} onClick={() => toggle(word)}>{word}</button>
                ) : (
                  <span>{word}</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

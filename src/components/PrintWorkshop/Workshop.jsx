import React, { useRef, useState } from 'preact/compat';
import Motif, { BLOCKS, DYES } from './Motif';
import Product from './Product';

const ON_THE_LINE = ['scarf', 'shirt', 'tablecloth'];
const START = { block: 'flower', dye: 'madder' };

export default function Workshop({ children }) {
  const [print, setPrint] = useState(START);
  // The bag was painted by hand, so it keeps the first print until it joins the others.
  const [bagJoined, setBagJoined] = useState(false);
  const [changes, setChanges] = useState(0);
  const dyesRef = useRef(null);

  const bag = bagJoined ? print : START;
  const bagBehind = bag.block !== print.block || bag.dye !== print.dye;

  const change = (next) => {
    setPrint({ ...print, ...next });
    setChanges(changes + 1);
  };

  let message = 'Pick another block or dye, and watch the clothesline.';
  if (bagBehind) message = 'One change, three products updated. The bag was painted by hand, so it got left behind.';
  else if (bagJoined && changes) message = 'One change, all four products updated. That’s a design system.';
  else if (bagJoined) message = 'Now the bag uses the block too. Change something again.';
  else if (changes) message = 'Everything matches again, but only by luck. The bag is still painted by hand.';

  return (
    <>
      <div className="line">
        {ON_THE_LINE.map((name) => (
          <div className="line__item" key={name}>
            <Product name={name} {...print} />
          </div>
        ))}
        <div className="line__item" data-behind={bagBehind}>
          <Product name="bag" {...bag} />
        </div>
      </div>

      <div className="bench">
        <div className="bench__copy">{children}</div>
        <div className="bench__tools">
          <fieldset>
            <legend>Block</legend>
            <div className="blocks">
              {BLOCKS.map(({ id, name }) => (
                <label key={id} className="block">
                  <input
                    type="radio"
                    name="block"
                    className="sr-only"
                    checked={print.block === id}
                    onChange={() => change({ block: id })}
                  />
                  <span className="block__wood"><Motif name={id} /></span>
                  {name}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Dye</legend>
            <div className="dyes" ref={dyesRef}>
              {DYES.map(({ id, name, color }) => (
                <label key={id} className="dye">
                  <input
                    type="radio"
                    name="dye"
                    className="sr-only"
                    checked={print.dye === id}
                    onChange={() => change({ dye: id })}
                  />
                  <span className="dye__pot" style={{ backgroundColor: color }} />
                  {name}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="bench__note">
            <p aria-live="polite">{message}</p>
            {bagBehind && (
              <button
                type="button"
                className="btn btn--solid"
                onClick={() => {
                  setBagJoined(true);
                  setChanges(0);
                  // This button is about to go, so keep keyboard users at the bench.
                  dyesRef.current.querySelector(':checked').focus({ preventScroll: true });
                }}
              >
                Print the bag too
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

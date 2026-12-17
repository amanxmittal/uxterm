import React, { useState } from 'preact/compat';
import Grocery from './Grocery';
import { ITEMS, useYourSort } from './sorts';

// Grouped so the shopkeeper's blocks sit along the diagonal.
const ROWS = [...ITEMS].sort((a, b) => a.kind - b.kind || a.meal - b.meal);

export default function AgreementGrid({ children }) {
  const [open, setOpen] = useState(false);
  const yours = useYourSort();
  const people = yours ? 3 : 2;

  const count = (a, b) =>
    Number(a.kind === b.kind) + Number(a.meal === b.meal) + Number(Boolean(yours) && yours[a.id] === yours[b.id]);

  return (
    <>
      <div className="test__intro">
        <div className="test__copy">{children}</div>
        <button type="button" className="btn" aria-expanded={open} aria-controls="agreement" onClick={() => setOpen(!open)}>
          {open ? 'Close the grid' : 'Open the grid'}
        </button>
      </div>
      <div id="agreement" className="test__panel" hidden={!open}>
        <div className="test__controls">
          <p className="test__how">Each box shows how many people put those two things on the same shelf.</p>
          <p>
            {yours
              ? 'This grid counts you, the shopkeeper and the cook. A 2 means you agreed with one of them.'
              : 'This grid counts the shopkeeper and the cook. Fill the shelves above and you will be added.'}
          </p>
          <p>
            With 15 or more people, strong groups show up as blocks of high numbers. Those blocks are good
            candidates for your menu.
          </p>
        </div>
        <table className="grid">
          <caption className="sr-only">Number of people out of {people} who grouped each pair</caption>
          <thead>
            <tr>
              <td />
              {ROWS.slice(0, -1).map((item) => (
                <th scope="col" key={item.id}>
                  <Grocery name={item.id} />
                  <span className="sr-only">{item.id}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.slice(1).map((row, i) => (
              <tr key={row.id}>
                <th scope="row">{row.id}</th>
                {ROWS.slice(0, i + 1).map((col) => {
                  const n = count(row, col);
                  return <td key={col.id} data-count={n}>{n}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

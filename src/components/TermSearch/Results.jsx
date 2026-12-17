import React from 'preact/compat';
import './results.scss';

export default function Results({ idPrefix, search, onPick }) {
  const { query, results, status, activeIndex, setActiveIndex } = search;
  const asked = query.trim().length > 0;

  return (
    <>
      <div role="status">
        {status === 'failed' && (
          <p className="term-results__note">
            Search could not load. Check your connection and try again, or use the A to Z further down the page.
          </p>
        )}
        {status === 'ready' && asked && !results.length && (
          <p className="term-results__note">Nothing for “{query.trim()}” yet. Try describing it in other words.</p>
        )}
      </div>
      <div className="term-results" id={`${idPrefix}-list`} role="listbox" aria-label="Terms">
        {results.map((term, i) => (
          <a
            key={term.slug}
            role="option"
            id={`${idPrefix}-${i}`}
            aria-selected={i === activeIndex}
            href={term.slug}
            tabIndex={-1}
            onMouseEnter={() => setActiveIndex(i)}
            onClick={onPick}
          >
            <strong>{term.title}</strong>
            <span>{term.summary}</span>
          </a>
        ))}
      </div>
    </>
  );
}

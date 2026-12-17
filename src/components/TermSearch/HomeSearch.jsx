import React, { useEffect, useRef, useState } from 'preact/compat';
import Results from './Results';
import { useTermSearch } from './useTermSearch';

const EXAMPLES = ['Buttons are hard to tap', 'Users get lost', 'What price to show first'];

export default function HomeSearch() {
  const search = useTermSearch({ idPrefix: 'home-result', limit: 5 });
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);
  const inputRef = useRef(null);
  const { query, setQuery, load, inputProps } = search;

  useEffect(() => {
    const onPointerDown = (e) => {
      if (!boxRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, []);

  const showResults = open && query.trim().length > 0 && search.status !== 'idle';

  return (
    <div
      className="home-search"
      ref={boxRef}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <label htmlFor="home-search">What are you stuck on?</label>
      <div className="home-search__box">
        <input
          {...inputProps}
          ref={inputRef}
          id="home-search"
          placeholder="Type a problem or a term"
          aria-expanded={showResults && search.results.length > 0}
          onFocus={() => {
            load();
            setOpen(true);
          }}
          onChange={(e) => {
            inputProps.onChange(e);
            load();
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setOpen(false);
            else if (showResults) inputProps.onKeyDown(e);
            else if (e.key === 'ArrowDown') setOpen(true);
          }}
        />
        <div className="home-search__results" hidden={!showResults}>
          <Results idPrefix="home-result" search={search} />
        </div>
      </div>
      <div className="home-search__examples">
        <span>Try</span>
        {EXAMPLES.map((example) => (
          <button
            type="button"
            key={example}
            onClick={() => {
              setQuery(example);
              load();
              setOpen(true);
              inputRef.current.focus();
            }}
          >
            {example}
          </button>
        ))}
      </div>
    </div>
  );
}

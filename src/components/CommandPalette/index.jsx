import React, { useEffect, useMemo, useRef, useState } from 'react';
import { X } from 'lucide-react';
import styles from './styles.module.scss';

function normalize(str) {
  return (str || '')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

// Fetched the first time someone opens search, then kept for the visit.
let termsRequest;
const loadTerms = () => {
  termsRequest ??= fetch('/search.json')
    .then((res) => {
      if (!res.ok) throw new Error(`Search data: ${res.status}`);
      return res.json();
    })
    .catch((error) => {
      termsRequest = undefined;
      throw error;
    });
  return termsRequest;
};

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [terms, setTerms] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | failed
  const dialogRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const onOpenEvent = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('uxterm:open-search', onOpenEvent);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('uxterm:open-search', onOpenEvent);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) {
      setQuery('');
      setActiveIndex(0);
      dialog.showModal();
      loadTerms().then(
        (data) => {
          setTerms(data);
          setStatus('ready');
        },
        () => setStatus('failed')
      );
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const results = useMemo(() => {
    const q = normalize(query);
    if (!q) return terms.slice(0, 8);
    const tokens = q.split(' ').filter(Boolean);

    return terms.map((term) => {
      const titleNorm = normalize(term.title);
      const summaryNorm = normalize(`${term.summary} ${term.topics}`);
      const deepNorm = normalize(term.more);

      let score = 0;
      if (titleNorm.startsWith(q)) score = 4;
      else if (tokens.every((t) => titleNorm.includes(t))) score = 3;
      else if (tokens.every((t) => summaryNorm.includes(t))) score = 2;
      else if (tokens.every((t) => deepNorm.includes(t))) score = 1;

      return { term, score };
    })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10)
      .map((r) => r.term);
  }, [terms, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [results]);

  useEffect(() => {
    document.getElementById(`search-result-${activeIndex}`)?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const handleKeyDown = (e) => {
    if (!results.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = results[activeIndex];
      if (target) {
        setOpen(false);
        window.location.href = target.slug;
      }
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label="Search UX terms"
      onClose={() => setOpen(false)}
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className={styles.modal}>
        <div className={styles.inputRow}>
          <input
            type="text"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="search-results"
            aria-activedescendant={results.length ? `search-result-${activeIndex}` : undefined}
            aria-label="Search UX terms"
            autoComplete="off"
            className={styles.input}
            placeholder="Search a term"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button type="button" className={styles.closeBtn} onClick={() => setOpen(false)} aria-label="Close search">
            <X size={22} strokeWidth={2.25} />
          </button>
        </div>

        {status === 'failed' && (
          <p className={styles.empty} role="status">
            Search could not load. Check your connection and open it again, or use the A to Z at the bottom of the page.
          </p>
        )}
        {status === 'ready' && results.length === 0 && (
          <p className={styles.empty} role="status">
            No term matches &ldquo;{query}&rdquo;. Try a shorter word.
          </p>
        )}
        <ul className={styles.list} id="search-results" role="listbox" aria-label="Terms">
          {results.map((term, idx) => (
            <li key={term.slug} role="option" id={`search-result-${idx}`} aria-selected={idx === activeIndex}>
              <a
                href={term.slug}
                tabIndex={-1}
                className={`${styles.item} ${idx === activeIndex ? styles.itemActive : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setOpen(false)}
              >
                <span className={styles.itemTitle}>{term.title}</span>
                <span className={styles.itemSub}>{term.summary}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}

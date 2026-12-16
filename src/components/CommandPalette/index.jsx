import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { GLOSSARY_TERMS } from '../../data/glossaryIndex';
import termInsights from '../../data/termInsights.json';
import { TERM_SPECS } from '../../data/termSpecs';
import styles from './styles.module.scss';

function normalize(str) {
  return (str || '')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    const onOpenEvent = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('uxterm:open-search', onOpenEvent);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('uxterm:open-search', onOpenEvent);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = normalize(query);
    if (!q) return GLOSSARY_TERMS.slice(0, 8);
    const tokens = q.split(' ').filter(Boolean);

    return GLOSSARY_TERMS.map((term) => {
      const titleNorm = normalize(term.title);
      const summaryNorm = normalize(`${term.summary} ${term.tags.join(' ')}`);
      const insight = termInsights[term.slug];
      const spec = TERM_SPECS[term.id];
      const deepNorm = normalize(
        `${insight?.example || ''} ${insight?.interview || ''} ${spec?.inCode || ''} ${spec?.metric || ''}`
      );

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
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [results.length]);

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

  if (!open) return null;

  return (
    <div
      className={styles.backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Search UX Glossary"
    >
      <div className={styles.modal} onKeyDown={handleKeyDown}>
        <div className={styles.inputRow}>
          <Search size={18} strokeWidth={2} className={styles.icon} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            className={styles.input}
            placeholder="Jump to any UX concept, law, example, or code spec..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            className={styles.closeBtn}
            onClick={() => setOpen(false)}
            aria-label="Close search"
          >
            <X size={16} strokeWidth={2} />
          </button>
        </div>

        <ul className={styles.list}>
          {results.length === 0 ? (
            <li className={styles.empty}>No matching UX concepts for &ldquo;{query}&rdquo;.</li>
          ) : (
            results.map((term, idx) => (
              <li key={term.slug}>
                <a
                  href={term.slug}
                  className={`${styles.item} ${idx === activeIndex ? styles.itemActive : ''}`}
                  onClick={() => setOpen(false)}
                >
                  <div className={styles.itemBody}>
                    <span className={styles.itemTitle}>{term.title}</span>
                    <span className={styles.itemSub}>{term.summary}</span>
                  </div>
                  <div className={styles.itemRight}>
                    <span className={styles.itemTag}>{term.tags[0]}</span>
                    <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                  </div>
                </a>
              </li>
            ))
          )}
        </ul>

        <div className={styles.footer}>
          <span><kbd>↑</kbd> <kbd>↓</kbd> navigate</span>
          <span><kbd>Enter</kbd> open concept</span>
          <span><kbd>Esc</kbd> close</span>
        </div>
      </div>
    </div>
  );
}

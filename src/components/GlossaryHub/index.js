import React, { useMemo, useState } from 'react';
import Link from '@docusaurus/Link';
import { useHistory } from '@docusaurus/router';
import { GLOSSARY_TERMS } from '../../data/glossaryIndex';
import styles from './styles.module.scss';

const TOPICS = [
  'All',
  'UX Laws & Psychology',
  'User Research',
  'Information Architecture',
  'UI & Visual Design',
  'Testing & Validation',
  'Product Strategy',
  'Accessibility & Ethics',
];

const STARTER_SLUGS = [
  '/u/user-experience',
  '/u/ux-vs-ui',
  '/u/usability',
  '/i/information-architecture',
  '/c/cognitive-load',
  '/f/fitts-law',
  '/h/hicks-law',
  '/u/user-testing',
  '/w/wireframe',
  '/w/web-accessibility',
];

const ALL_LETTERS = [
  '#', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K',
  'L', 'M', 'N', 'O', 'P', 'R', 'S', 'T', 'U', 'V', 'W',
];

export default function GlossaryHub() {
  const [query, setQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const history = useHistory();

  const topicCounts = useMemo(() => {
    const counts = { All: GLOSSARY_TERMS.length };
    for (const t of GLOSSARY_TERMS) {
      for (const tag of t.tags) {
        counts[tag] = (counts[tag] || 0) + 1;
      }
    }
    return counts;
  }, []);

  const starterTerms = useMemo(
    () =>
      STARTER_SLUGS.map((slug) =>
        GLOSSARY_TERMS.find((item) => item.slug === slug)
      ).filter(Boolean),
    []
  );

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((term) => {
      const matchesTopic =
        selectedTopic === 'All' || term.tags.includes(selectedTopic);
      if (!matchesTopic) return false;
      if (!q) return true;
      return (
        term.title.toLowerCase().includes(q) ||
        term.summary.toLowerCase().includes(q) ||
        term.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [query, selectedTopic]);

  const groupedByLetter = useMemo(() => {
    const map = new Map();
    for (const letter of ALL_LETTERS) {
      map.set(letter, []);
    }
    for (const term of filteredTerms) {
      const key = map.has(term.letter) ? term.letter : '#';
      map.get(key).push(term);
    }
    return Array.from(map.entries()).filter(([, items]) => items.length > 0);
  }, [filteredTerms]);

  const activeLetters = useMemo(
    () => new Set(groupedByLetter.map(([l]) => l)),
    [groupedByLetter]
  );

  const handleRandomTerm = () => {
    const pool = filteredTerms.length > 0 ? filteredTerms : GLOSSARY_TERMS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) {
      history.push(pick.slug);
    }
  };

  const showStarter = !query.trim() && selectedTopic === 'All';

  return (
    <section
      className={`uxterm-hub-root ${styles.hub}`}
      aria-label="UX Glossary Directory"
    >
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <label htmlFor="glossary-filter-input" className={styles.srOnly}>
            Filter UX terms
          </label>
          <input
            id="glossary-filter-input"
            type="search"
            className={styles.searchInput}
            placeholder={`Search ${GLOSSARY_TERMS.length} terms by name or meaning...`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <span className={styles.countMeta}>
            {filteredTerms.length} / {GLOSSARY_TERMS.length}
          </span>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={handleRandomTerm}
          >
            Random Term
          </button>
          <Link to="/practice" className={styles.primaryLink}>
            Study Flashcards →
          </Link>
        </div>
      </div>

      <div className={styles.topicTabs} role="tablist" aria-label="Filter by discipline">
        {TOPICS.map((topic) => {
          const active = selectedTopic === topic;
          return (
            <button
              key={topic}
              type="button"
              role="tab"
              aria-selected={active}
              className={`${styles.topicTab} ${active ? styles.topicTabActive : ''}`}
              onClick={() => setSelectedTopic(topic)}
            >
              <span>{topic}</span>
              <span className={styles.tabCount}>{topicCounts[topic] || 0}</span>
            </button>
          );
        })}
      </div>

      <nav className={styles.alphaBar} aria-label="Jump to letter">
        {ALL_LETTERS.map((letter) => {
          const enabled = activeLetters.has(letter);
          const anchorId = letter === '#' ? 'letter-num' : `letter-${letter}`;
          return enabled ? (
            <a key={letter} href={`#${anchorId}`} className={styles.alphaLink}>
              {letter}
            </a>
          ) : (
            <span key={letter} className={styles.alphaDisabled}>
              {letter}
            </span>
          );
        })}
      </nav>

      {showStarter && (
        <div className={styles.starterSection}>
          <div className={styles.starterHeader}>
            <span className={styles.eyebrow}>Recommended Reading Path</span>
            <h3 className={styles.starterHeading}>10 Core Concepts to Start With</h3>
          </div>
          <ol className={styles.starterList}>
            {starterTerms.map((term, idx) => (
              <li key={term.slug} className={styles.starterItem}>
                <Link to={term.slug} className={styles.starterLink}>
                  <span className={styles.starterIndex}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className={styles.starterName}>{term.title}</span>
                  <span className={styles.starterArrow} aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      )}

      {filteredTerms.length === 0 ? (
        <div className={styles.emptyState}>
          <p>No terms matched &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={() => {
              setQuery('');
              setSelectedTopic('All');
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className={styles.directory}>
          {groupedByLetter.map(([letter, items]) => {
            const anchorId = letter === '#' ? 'letter-num' : `letter-${letter}`;
            return (
              <div key={letter} id={anchorId} className={styles.letterSection}>
                <div className={styles.letterCol}>
                  <span className={styles.letterGlyph}>{letter}</span>
                  <span className={styles.letterCount}>{items.length}</span>
                </div>
                <div className={styles.entriesCol}>
                  {items.map((term) => (
                    <Link key={term.slug} to={term.slug} className={styles.entryRow}>
                      <div className={styles.entryMain}>
                        <span className={styles.entryTitle}>{term.title}</span>
                        <span className={styles.entrySummary}>{term.summary}</span>
                      </div>
                      <span className={styles.entryArrow} aria-hidden="true">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Shuffle, Sparkles, Code2 } from 'lucide-react';
import PosterArtwork from '../PosterArtwork';
import { GLOSSARY_TERMS } from '../../data/glossaryIndex';
import { DISCIPLINES, DISCIPLINE_ORDER, getDisciplineTheme } from '../../data/disciplines';
import termInsights from '../../data/termInsights.json';
import { TERM_SPECS } from '../../data/termSpecs';
import styles from './styles.module.scss';

const TOPICS = ['All', 'Core 10', ...DISCIPLINE_ORDER];

const CORE_SLUGS = [
  '/user-experience',
  '/ux-vs-ui',
  '/usability',
  '/information-architecture',
  '/cognitive-load',
  '/fitts-law',
  '/hicks-law',
  '/user-testing',
  '/wireframe',
  '/web-accessibility',
];

const LAB_IDS = new Set([
  'fitts-law',
  'hicks-law',
  'gestalt-laws-of-grouping',
  'web-accessibility',
  'inclusive-design',
  'color-theory',
  'chunking',
  'millers-law',
  'progressive-disclosure',
  'leading',
]);

const SUGGESTED_QUERIES = [
  "Fitts's Law",
  'Cognitive Load',
  'WCAG',
  'Thumb zone',
  'clamp()',
];

const SEARCH_ALIASES = {
  a11y: 'accessibility wcag',
  wcag: 'accessibility contrast',
  ia: 'information architecture navigation',
  ux: 'user experience',
  ui: 'user interface visual',
  ab: 'a b testing',
  llm: 'ai llm',
  cro: 'conversion rate optimization',
};

const ALL_LETTERS = [
  '#', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K',
  'L', 'M', 'N', 'O', 'P', 'R', 'S', 'T', 'U', 'V', 'W',
];

function normalizeText(value) {
  return (value || '')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function includesAllTokens(haystack, tokens) {
  return tokens.every((token) => haystack.includes(token));
}

function getSearchScore(term, normalizedQuery, tokens) {
  const titleNorm = normalizeText(term.title);
  if (titleNorm.startsWith(normalizedQuery)) return 4;
  if (titleNorm.includes(normalizedQuery) || includesAllTokens(titleNorm, tokens)) {
    return 3;
  }

  const summaryAndTags = normalizeText(`${term.summary} ${term.tags.join(' ')}`);
  if (
    summaryAndTags.includes(normalizedQuery) ||
    includesAllTokens(summaryAndTags, tokens)
  ) {
    return 2;
  }

  const insight = termInsights[term.slug];
  const spec = TERM_SPECS[term.id];
  const deepNorm = normalizeText(
    `${insight?.example || ''} ${insight?.interview || ''} ${spec?.inCode || ''} ${spec?.metric || ''} ${spec?.snippet || ''}`
  );
  if (deepNorm.includes(normalizedQuery) || includesAllTokens(deepNorm, tokens)) {
    return 1;
  }

  return 0;
}

export default function PosterGallery() {
  const [query, setQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [viewMode, setViewMode] = useState('posters'); // 'posters' | 'index'
  const inputRef = useRef(null);

  const plateMap = useMemo(() => {
    const map = new Map();
    GLOSSARY_TERMS.forEach((term, idx) => {
      map.set(term.slug, String(idx + 1).padStart(3, '0'));
    });
    return map;
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get('topic');
    if (t && TOPICS.includes(t)) {
      setSelectedTopic(t);
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) {
        return;
      }
      e.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const topicCounts = useMemo(() => {
    const counts = {
      All: GLOSSARY_TERMS.length,
      'Core 10': CORE_SLUGS.length,
    };
    for (const t of GLOSSARY_TERMS) {
      for (const tag of t.tags) {
        counts[tag] = (counts[tag] || 0) + 1;
      }
    }
    return counts;
  }, []);

  const filteredTerms = useMemo(() => {
    const topicPool =
      selectedTopic === 'All'
        ? GLOSSARY_TERMS
        : selectedTopic === 'Core 10'
          ? CORE_SLUGS.map((slug) =>
              GLOSSARY_TERMS.find((item) => item.slug === slug)
            ).filter(Boolean)
          : GLOSSARY_TERMS.filter((term) => term.tags.includes(selectedTopic));

    const baseNorm = normalizeText(query);
    if (!baseNorm) return topicPool;

    const expanded = baseNorm
      .split(' ')
      .map((tok) => SEARCH_ALIASES[tok] || tok)
      .join(' ');
    const tokens = Array.from(new Set(expanded.split(' ').filter(Boolean)));

    return topicPool
      .map((term) => ({
        term,
        score: Math.max(
          getSearchScore(term, baseNorm, baseNorm.split(' ')),
          getSearchScore(term, expanded, tokens)
        ),
      }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((item) => item.term);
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
      window.location.href = pick.slug;
    }
  };

  const practiceHref =
    selectedTopic === 'All' || selectedTopic === 'Core 10'
      ? '/practice'
      : `/practice?topic=${encodeURIComponent(selectedTopic)}`;

  const topicNote =
    selectedTopic === 'Core 10'
      ? 'Ten foundational concepts every UX designer and front-end engineer should know cold.'
      : DISCIPLINES[selectedTopic]?.description;

  return (
    <section className={styles.gallery} aria-label="UX Poster Gallery">
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <label htmlFor="gallery-filter-input" className={styles.srOnly}>
            Filter UX posters
          </label>
          <input
            ref={inputRef}
            id="gallery-filter-input"
            type="search"
            className={styles.searchInput}
            placeholder="Filter posters by law, example, interview tip, or CSS spec..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className={styles.searchRight}>
            {query ? (
              <button
                type="button"
                className={styles.clearBtn}
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                aria-label="Clear filter"
              >
                ×
              </button>
            ) : (
              <kbd className={styles.slashHint} aria-hidden="true">
                /
              </kbd>
            )}
            <span className={styles.countMeta}>
              {filteredTerms.length} / {selectedTopic === 'Core 10' ? CORE_SLUGS.length : GLOSSARY_TERMS.length}
            </span>
          </div>
        </div>

        <div className={styles.actions}>
          <div className={styles.viewSwitch} role="group" aria-label="Display mode">
            <button
              type="button"
              className={`${styles.viewBtn} ${viewMode === 'posters' ? styles.viewBtnActive : ''}`}
              onClick={() => setViewMode('posters')}
            >
              Posters
            </button>
            <button
              type="button"
              className={`${styles.viewBtn} ${viewMode === 'index' ? styles.viewBtnActive : ''}`}
              onClick={() => setViewMode('index')}
            >
              A–Z Index
            </button>
          </div>

          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={handleRandomTerm}
            title="Open a random concept"
          >
            <Shuffle size={14} strokeWidth={2} aria-hidden="true" />
            <span>Surprise me</span>
          </button>

          <a href={practiceHref} className={styles.primaryLink}>
            Study Flashcards →
          </a>
        </div>
      </div>

      <div className={styles.topicTabs} role="tablist" aria-label="Filter by UX discipline">
        {TOPICS.map((topic) => {
          const active = selectedTopic === topic;
          const swatch = DISCIPLINES[topic]?.posterBg;
          return (
            <button
              key={topic}
              type="button"
              role="tab"
              aria-selected={active}
              className={`${styles.topicTab} ${active ? styles.topicTabActive : ''}`}
              onClick={() => setSelectedTopic(topic)}
            >
              {swatch && (
                <span
                  className={styles.swatch}
                  style={{ backgroundColor: swatch }}
                  aria-hidden="true"
                />
              )}
              <span>{topic}</span>
              <span className={styles.tabCount}>{topicCounts[topic] || 0}</span>
            </button>
          );
        })}
      </div>

      {topicNote && <p className={styles.topicSummary}>{topicNote}</p>}

      {viewMode === 'index' && (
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
      )}

      {filteredTerms.length === 0 ? (
        <div className={styles.emptyState}>
          <p>No concept posters matched &ldquo;{query}&rdquo;.</p>
          <div className={styles.suggestRow}>
            {SUGGESTED_QUERIES.map((sample) => (
              <button
                key={sample}
                type="button"
                className={styles.suggestChip}
                onClick={() => {
                  setSelectedTopic('All');
                  setQuery(sample);
                }}
              >
                {sample}
              </button>
            ))}
          </div>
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
      ) : viewMode === 'posters' ? (
        <div className={styles.posterGrid}>
          {filteredTerms.map((term) => {
            const theme = getDisciplineTheme(term.tags[0]);
            const plateNumber = plateMap.get(term.slug) || '001';
            const hasLab = LAB_IDS.has(term.id);
            const hasSpec = Boolean(TERM_SPECS[term.id]);

            return (
              <a
                key={term.slug}
                href={term.slug}
                className={styles.posterCard}
              >
                <div
                  className={styles.posterPlate}
                  style={{
                    backgroundColor: theme.posterBg,
                    color: theme.posterInk,
                  }}
                >
                  <div className={styles.plateMeta}>
                    <span className={styles.plateNo}>NO. {plateNumber}</span>
                    <span
                      className={styles.plateDiscipline}
                      style={{ color: theme.posterMuted }}
                    >
                      {theme.shortLabel}
                    </span>
                  </div>
                  <div className={styles.plateArt}>
                    <PosterArtwork
                      id={term.id}
                      title={term.title}
                      plateNumber={plateNumber}
                      accent={theme.posterAccent}
                      ink={theme.posterInk}
                      muted={theme.posterMuted}
                    />
                  </div>
                </div>

                <div className={styles.posterBody}>
                  <h2 className={styles.posterTitle}>{term.title}</h2>
                  <p className={styles.posterSummary}>{term.summary}</p>
                  {(hasLab || hasSpec) && (
                    <div className={styles.posterBadges}>
                      {hasLab && (
                        <span className={styles.specTag}>
                          <Sparkles size={12} strokeWidth={2} aria-hidden="true" />
                          <span>Interactive Lab</span>
                        </span>
                      )}
                      {hasSpec && (
                        <span className={styles.specTag}>
                          <Code2 size={12} strokeWidth={2} aria-hidden="true" />
                          <span>Code Spec</span>
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </a>
            );
          })}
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
                  {items.map((term) => {
                    const theme = getDisciplineTheme(term.tags[0]);
                    return (
                      <a key={term.slug} href={term.slug} className={styles.entryRow}>
                        <div className={styles.entryLeft}>
                          <span
                            className={styles.swatch}
                            style={{ backgroundColor: theme.posterBg }}
                            aria-hidden="true"
                          />
                          <div className={styles.entryMain}>
                            <span className={styles.entryTitle}>{term.title}</span>
                            <span className={styles.entrySummary}>{term.summary}</span>
                          </div>
                        </div>
                        <span className={styles.entryPlate}>NO. {plateMap.get(term.slug)}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { GLOSSARY_TERMS } from '../../data/glossaryIndex';
import { DISCIPLINE_ORDER, getDisciplineTheme } from '../../data/disciplines';
import { TERM_SPECS } from '../../data/termSpecs';
import termInsights from '../../data/termInsights.json';
import styles from './styles.module.scss';

const TOPICS = ['All', ...DISCIPLINE_ORDER];

function buildDeterministicQuestion(pool) {
  const target = pool[0] || GLOSSARY_TERMS[0];
  const distractors = GLOSSARY_TERMS.filter((t) => t.slug !== target.slug).slice(0, 3);
  return { target, options: [target, ...distractors] };
}

function buildQuestion(pool, excludeSlug) {
  const answerPool = pool.filter((t) => t.slug !== excludeSlug);
  const target =
    answerPool[Math.floor(Math.random() * answerPool.length)] || pool[0];
  const distractors = GLOSSARY_TERMS.filter((t) => t.slug !== target.slug)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  const options = [target, ...distractors].sort(() => Math.random() - 0.5);
  return { target, options };
}

export default function PracticeDeck() {
  const [mode, setMode] = useState('flashcards');
  const [topic, setTopic] = useState('All');
  const [cardIndex, setCardIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [knownSlugs, setKnownSlugs] = useState([]);

  const pool = useMemo(() => {
    if (topic === 'All') return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter((t) => t.tags.includes(topic));
  }, [topic]);

  const [question, setQuestion] = useState(() =>
    buildDeterministicQuestion(GLOSSARY_TERMS)
  );
  const [selectedSlug, setSelectedSlug] = useState(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramTopic = params.get('topic');
    const validTopic = paramTopic && TOPICS.includes(paramTopic) ? paramTopic : 'All';
    setTopic(validTopic);
    const initialPool =
      validTopic === 'All'
        ? GLOSSARY_TERMS
        : GLOSSARY_TERMS.filter((t) => t.tags.includes(validTopic));
    setQuestion(buildQuestion(initialPool));

    try {
      const saved = JSON.parse(localStorage.getItem('uxterm_known') || '[]');
      if (Array.isArray(saved)) setKnownSlugs(saved);
    } catch {
      // Ignore storage failures in private browsing.
    }
  }, []);

  const safeIndex = pool.length ? cardIndex % pool.length : 0;
  const currentCard = pool[safeIndex] || GLOSSARY_TERMS[0];
  const currentTheme = getDisciplineTheme(currentCard?.tags?.[0]);
  const currentSpec = TERM_SPECS[currentCard?.id];
  const currentInsight = termInsights[currentCard?.slug];

  const handleTopicChange = (nextTopic) => {
    setTopic(nextTopic);
    setCardIndex(0);
    setRevealed(false);
    const nextPool =
      nextTopic === 'All'
        ? GLOSSARY_TERMS
        : GLOSSARY_TERMS.filter((t) => t.tags.includes(nextTopic));
    setQuestion(buildQuestion(nextPool));
    setSelectedSlug(null);
  };

  const nextCard = useCallback(
    (delta) => {
      setRevealed(false);
      setCardIndex((prev) => (prev + delta + pool.length) % pool.length);
    },
    [pool.length]
  );

  const randomCard = () => {
    if (pool.length <= 1) return;
    setRevealed(false);
    let next = Math.floor(Math.random() * pool.length);
    if (next === safeIndex) next = (next + 1) % pool.length;
    setCardIndex(next);
  };

  const toggleKnown = useCallback(() => {
    if (!currentCard) return;
    setKnownSlugs((prev) => {
      const next = prev.includes(currentCard.slug)
        ? prev.filter((s) => s !== currentCard.slug)
        : [...prev, currentCard.slug];
      try {
        localStorage.setItem('uxterm_known', JSON.stringify(next));
      } catch {
        // Ignore storage errors.
      }
      return next;
    });
  }, [currentCard]);

  const handleAnswer = useCallback(
    (slug) => {
      if (selectedSlug) return;
      setSelectedSlug(slug);
      setScore((prev) => ({
        correct: prev.correct + (slug === question.target.slug ? 1 : 0),
        total: prev.total + 1,
      }));
    },
    [selectedSlug, question]
  );

  const nextQuestion = useCallback(() => {
    setSelectedSlug(null);
    setQuestion(buildQuestion(pool, question.target.slug));
  }, [pool, question]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName)) return;
      // Let focused buttons and links keep their native Space/Enter behaviour.
      if ((e.code === 'Space' || e.key === 'Enter') && e.target?.closest?.('button, a')) return;
      if (mode === 'flashcards') {
        if (e.code === 'Space') {
          e.preventDefault();
          setRevealed((r) => !r);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          nextCard(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          nextCard(-1);
        } else if (e.key.toLowerCase() === 'm') {
          toggleKnown();
        }
      } else if (mode === 'quiz') {
        if (!selectedSlug && ['1', '2', '3', '4'].includes(e.key)) {
          const opt = question.options[Number(e.key) - 1];
          if (opt) handleAnswer(opt.slug);
        } else if (selectedSlug && (e.key === 'Enter' || e.key === 'ArrowRight')) {
          e.preventDefault();
          nextQuestion();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, nextCard, toggleKnown, selectedSlug, question, handleAnswer, nextQuestion]);

  const isKnown = knownSlugs.includes(currentCard?.slug);
  const progressPct =
    mode === 'flashcards'
      ? Math.round((knownSlugs.length / GLOSSARY_TERMS.length) * 100)
      : score.total
      ? Math.round((score.correct / score.total) * 100)
      : 0;

  return (
    <div className={styles.wrap}>
      <header className={styles.header}>
        <h1 className={styles.title}>UX Practice &amp; Flashcards</h1>
        <p className={styles.subtitle}>
          Test recall across {pool.length} UX laws, research concepts, and engineering rules.
        </p>
      </header>

      <div className={styles.toolbar}>
        <div className={styles.modeTabs} role="tablist" aria-label="Study mode">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'flashcards'}
            className={`${styles.modeTab} ${mode === 'flashcards' ? styles.modeTabActive : ''}`}
            onClick={() => setMode('flashcards')}
          >
            Flashcards ({knownSlugs.length}/{GLOSSARY_TERMS.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'quiz'}
            className={`${styles.modeTab} ${mode === 'quiz' ? styles.modeTabActive : ''}`}
            onClick={() => setMode('quiz')}
          >
            Quick Quiz ({score.correct}/{score.total})
          </button>
        </div>

        <label className={styles.topicWrap}>
          <span className={styles.srOnly}>Filter by discipline</span>
          <select
            className={styles.topicSelect}
            value={topic}
            onChange={(e) => handleTopicChange(e.target.value)}
            aria-label="Filter deck by discipline"
          >
            {TOPICS.map((t) => (
              <option key={t} value={t}>
                {t === 'All' ? `All disciplines (${GLOSSARY_TERMS.length})` : t}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className={styles.progressTrack} aria-hidden="true">
        <div className={styles.progressFill} style={{ width: `${progressPct}%` }} />
      </div>

      {mode === 'flashcards' ? (
        <>
          <div className={styles.cardStage}>
            <div
              className={styles.cardHeaderBand}
              style={{
                backgroundColor: currentTheme.posterBg,
                color: currentTheme.posterInk,
              }}
            >
              <span>
                CARD {safeIndex + 1} / {pool.length} · {currentCard.tags[0]}
              </span>
              <span
                style={{
                  color: isKnown ? currentTheme.posterAccent : currentTheme.posterMuted,
                }}
              >
                {isKnown ? 'MASTERED' : 'REVIEWING'}
              </span>
            </div>

            <div className={styles.cardBody}>
              <h2 className={styles.termPrompt}>{currentCard.title}</h2>

              {revealed ? (
                <div className={styles.answerReveal}>
                  <p className={styles.answerText}>{currentCard.summary}</p>
                  {currentInsight?.interview && (
                    <p className={styles.answerNote}>
                      <strong>Interview cue:</strong> {currentInsight.interview}
                    </p>
                  )}
                  {currentSpec?.inCode && (
                    <p className={styles.answerNote}>
                      <strong>In code:</strong> {currentSpec.inCode}
                    </p>
                  )}
                  <div className={styles.metaRow}>
                    <a href={currentCard.slug} className={styles.deepLink}>
                      Open full poster specimen →
                    </a>
                  </div>
                </div>
              ) : (
                <p className={styles.promptHint}>
                  Define this concept in your own words, then press Space or click Reveal.
                </p>
              )}

              <div className={styles.cardActions}>
                <button
                  type="button"
                  className={styles.primaryBtn}
                  onClick={() => setRevealed((r) => !r)}
                >
                  {revealed ? 'Hide Definition' : 'Reveal Definition'}
                </button>
                <button
                  type="button"
                  className={styles.btn}
                  onClick={() => nextCard(-1)}
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  className={styles.btn}
                  onClick={() => nextCard(1)}
                >
                  Next →
                </button>
                <button type="button" className={styles.btn} onClick={randomCard}>
                  Shuffle
                </button>
                <button
                  type="button"
                  className={`${styles.btn} ${isKnown ? styles.btnActive : ''}`}
                  onClick={toggleKnown}
                >
                  {isKnown ? '✓ Mastered' : 'Mark Mastered'}
                </button>
              </div>
            </div>
          </div>

          <div className={styles.shortcuts} aria-hidden="true">
            <span><kbd>Space</kbd> flip card</span>
            <span><kbd>←</kbd> <kbd>→</kbd> navigate</span>
            <span><kbd>M</kbd> mark mastered</span>
          </div>
        </>
      ) : (
        <>
          <div className={styles.cardStage}>
            <div className={styles.cardBody}>
              <div className={styles.quizMeta}>
                <span>Match definition to concept</span>
                <span>Score: {score.correct} / {score.total}</span>
              </div>

              <h2 className={styles.quizPrompt}>
                &ldquo;{question.target.summary}&rdquo;
              </h2>

              <div className={styles.optionsGrid}>
                {question.options.map((opt, idx) => {
                  const chosen = selectedSlug === opt.slug;
                  const isCorrectOpt = opt.slug === question.target.slug;
                  let extra = '';
                  if (selectedSlug) {
                    if (isCorrectOpt) extra = styles.optionCorrect;
                    else if (chosen) extra = styles.optionWrong;
                  }
                  return (
                    <button
                      key={opt.slug}
                      type="button"
                      className={`${styles.optionBtn} ${extra}`}
                      onClick={() => handleAnswer(opt.slug)}
                      disabled={Boolean(selectedSlug)}
                    >
                      <span>{opt.title}</span>
                      <kbd className={styles.keyNum}>{idx + 1}</kbd>
                    </button>
                  );
                })}
              </div>

              {selectedSlug && (
                <div className={styles.quizFooter}>
                  <a href={question.target.slug} className={styles.deepLink}>
                    Inspect {question.target.title} specimen →
                  </a>
                  <button
                    type="button"
                    className={styles.primaryBtn}
                    onClick={nextQuestion}
                  >
                    Next Question →
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className={styles.shortcuts} aria-hidden="true">
            <span><kbd>1</kbd>–<kbd>4</kbd> choose answer</span>
            <span><kbd>Enter</kbd> next question</span>
          </div>
        </>
      )}
    </div>
  );
}

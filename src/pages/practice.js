import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { GLOSSARY_TERMS } from '../data/glossaryIndex';
import styles from './practice.module.scss';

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

export default function PracticePage() {
  const [mode, setMode] = useState('flashcards');
  const [topic, setTopic] = useState('All');
  const [cardIndex, setCardIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [knownSlugs, setKnownSlugs] = useState([]);

  const pool = useMemo(() => {
    if (topic === 'All') return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter((t) => t.tags.includes(topic));
  }, [topic]);

  const [question, setQuestion] = useState(() => buildQuestion(GLOSSARY_TERMS));
  const [selectedSlug, setSelectedSlug] = useState(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const safeIndex = pool.length ? cardIndex % pool.length : 0;
  const currentCard = pool[safeIndex] || GLOSSARY_TERMS[0];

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
    (offset = 1) => {
      setRevealed(false);
      setCardIndex((prev) => (prev + offset + pool.length) % pool.length);
    },
    [pool.length]
  );

  const randomCard = useCallback(() => {
    setRevealed(false);
    setCardIndex(Math.floor(Math.random() * pool.length));
  }, [pool.length]);

  const toggleKnown = useCallback(() => {
    if (!currentCard) return;
    setKnownSlugs((prev) =>
      prev.includes(currentCard.slug)
        ? prev.filter((s) => s !== currentCard.slug)
        : [...prev, currentCard.slug]
    );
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
    <Layout
      title="UX Practice: Flashcards & Quiz"
      description="Test your UX design terminology knowledge with interactive flashcards and a quick multiple-choice quiz."
    >
      <main className={styles.page}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Active Recall Study Deck</span>
          <h1 className={styles.title}>UX Practice &amp; Flashcards</h1>
          <p className={styles.subtitle}>
            Review {pool.length} UX concepts with flashcards or test your interview readiness with quick multiple-choice prompts.
          </p>
        </div>

        <div className={styles.toolbar}>
          <div className={styles.modeTabs} role="tablist" aria-label="Study mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'flashcards'}
              className={`${styles.tabBtn} ${mode === 'flashcards' ? styles.tabActive : ''}`}
              onClick={() => setMode('flashcards')}
            >
              Flashcards ({knownSlugs.length}/{GLOSSARY_TERMS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'quiz'}
              className={`${styles.tabBtn} ${mode === 'quiz' ? styles.tabActive : ''}`}
              onClick={() => setMode('quiz')}
            >
              Quick Quiz ({score.correct}/{score.total})
            </button>
          </div>

          <select
            aria-label="Filter study deck by topic"
            className={styles.topicSelect}
            value={topic}
            onChange={(e) => handleTopicChange(e.target.value)}
          >
            {TOPICS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.progressTrack} aria-hidden="true">
          <div className={styles.progressFill} style={{ width: `${progressPct}%` }} />
        </div>

        {mode === 'flashcards' && currentCard && (
          <>
            <div className={styles.card}>
              <div className={styles.metaRow}>
                <span>
                  Card {safeIndex + 1} / {pool.length}
                </span>
                <span>{isKnown ? 'Mastered' : 'Reviewing'}</span>
              </div>

              <h2 className={styles.termPrompt}>{currentCard.title}</h2>

              {revealed ? (
                <div className={styles.answerBox}>
                  <p className={styles.summaryText}>{currentCard.summary}</p>
                  <div className={styles.tagsRow}>
                    {currentCard.tags.map((tag) => (
                      <span key={tag} className={styles.tagPill}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link to={currentCard.slug} className={styles.readMoreLink}>
                    Open full guide, examples &amp; interview tips →
                  </Link>
                </div>
              ) : (
                <p className={styles.subtitle}>
                  Define this concept in your own words, then press Space or click Reveal.
                </p>
              )}

              <div className={styles.controlsRow}>
                <button
                  type="button"
                  className={styles.primaryBtn}
                  onClick={() => setRevealed((r) => !r)}
                >
                  {revealed ? 'Hide Definition' : 'Reveal Definition'}
                </button>
                <button type="button" className={styles.actionBtn} onClick={() => nextCard(-1)}>
                  ← Prev
                </button>
                <button type="button" className={styles.actionBtn} onClick={() => nextCard(1)}>
                  Next →
                </button>
                <button type="button" className={styles.actionBtn} onClick={randomCard}>
                  Shuffle
                </button>
                <button type="button" className={styles.actionBtn} onClick={toggleKnown}>
                  {isKnown ? 'Unmark Mastered' : 'Mark Mastered'}
                </button>
              </div>
            </div>

            <div className={styles.shortcutsHint}>
              <span><kbd>Space</kbd> flip card</span>
              <span><kbd>←</kbd> <kbd>→</kbd> navigate</span>
              <span><kbd>M</kbd> mark mastered</span>
            </div>
          </>
        )}

        {mode === 'quiz' && question?.target && (
          <>
            <div className={styles.card}>
              <div className={styles.metaRow}>
                <span>Match the definition to the UX term</span>
                <span>
                  Accuracy: {score.total ? `${progressPct}% (${score.correct}/${score.total})` : '—'}
                </span>
              </div>

              <p className={styles.quizPrompt}>&ldquo;{question.target.summary}&rdquo;</p>

              <div className={styles.optionsGrid}>
                {question.options.map((opt, idx) => {
                  const isSelected = selectedSlug === opt.slug;
                  const isCorrect = opt.slug === question.target.slug;
                  let extra = '';
                  if (selectedSlug) {
                    if (isCorrect) extra = styles.optionCorrect;
                    else if (isSelected) extra = styles.optionWrong;
                  }
                  return (
                    <button
                      key={opt.slug}
                      type="button"
                      disabled={Boolean(selectedSlug)}
                      className={`${styles.optionBtn} ${extra}`}
                      onClick={() => handleAnswer(opt.slug)}
                    >
                      <span className={styles.optionKey}>{idx + 1}</span>
                      <span>{opt.title}</span>
                    </button>
                  );
                })}
              </div>

              {selectedSlug && (
                <div className={styles.feedbackRow}>
                  <span>
                    {selectedSlug === question.target.slug ? 'Correct — ' : 'Answer: '}
                    <Link to={question.target.slug}>Read {question.target.title} →</Link>
                  </span>
                  <button type="button" className={styles.primaryBtn} onClick={nextQuestion}>
                    Next Question →
                  </button>
                </div>
              )}
            </div>

            <div className={styles.shortcutsHint}>
              <span><kbd>1</kbd>–<kbd>4</kbd> select answer</span>
              <span><kbd>Enter</kbd> or <kbd>→</kbd> next question</span>
            </div>
          </>
        )}
      </main>
    </Layout>
  );
}

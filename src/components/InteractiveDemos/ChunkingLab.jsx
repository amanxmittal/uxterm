import React, { useState } from 'preact/compat';
import styles from './styles.module.scss';

const SAMPLE_DIGITS = '4917284019364821';

export default function ChunkingLab() {
  const [chunked, setChunked] = useState(false);

  const formatted = chunked
    ? SAMPLE_DIGITS.replace(/(\d{4})(?=\d)/g, '$1  ')
    : SAMPLE_DIGITS;

  return (
    <div className={styles.demoBox}>
      <div className={styles.demoHeader}>
        <span className={styles.demoTitle}>Try it: read this number aloud</span>
        <span className={styles.demoBadge}>Memory</span>
      </div>
      <p className={styles.demoDesc}>
        Read it once, look away and say it back. Then split it into groups and try again.
      </p>
      <div className={styles.controlsRow}>
        <button
          type="button"
          aria-pressed={!chunked}
          className={`${styles.btn} ${!chunked ? styles.btnActive : ''}`}
          onClick={() => setChunked(false)}
        >
          All together
        </button>
        <button
          type="button"
          aria-pressed={chunked}
          className={`${styles.btn} ${chunked ? styles.btnActive : ''}`}
          onClick={() => setChunked(true)}
        >
          In groups of four
        </button>
      </div>
      <div className={styles.monoDisplay}>{formatted}</div>
      <div className={styles.statsRow}>
        <span>You see: <strong>{chunked ? '4 groups' : '16 digits in a row'}</strong></span>
      </div>
    </div>
  );
}

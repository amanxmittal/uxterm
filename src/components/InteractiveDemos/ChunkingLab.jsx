import React, { useState } from 'react';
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
        <span className={styles.demoTitle}>Interactive Lab: Unchunked vs. 4-Digit Memory Chunks</span>
        <span className={styles.demoBadge}>Working Memory</span>
      </div>
      <p className={styles.demoDesc}>
        Compare reading 16 raw digits at once against grouping them into four predictable chunks. Your brain holds ~4 chunks far more reliably than 16 isolated digits.
      </p>
      <div className={styles.controlsRow}>
        <button
          type="button"
          className={`${styles.btn} ${!chunked ? styles.btnActive : ''}`}
          onClick={() => setChunked(false)}
        >
          16 Raw Digits
        </button>
        <button
          type="button"
          className={`${styles.btn} ${chunked ? styles.btnActive : ''}`}
          onClick={() => setChunked(true)}
        >
          4 Chunked Groups
        </button>
      </div>
      <div className={styles.monoDisplay}>{formatted}</div>
      <div className={styles.statsRow}>
        <span>Cognitive units: <strong>{chunked ? '4 chunks' : '16 isolated digits'}</strong></span>
        <span>Error tolerance: <strong>{chunked ? 'High (scannable)' : 'Low (adjacent swaps)'}</strong></span>
      </div>
    </div>
  );
}

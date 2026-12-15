import React, { useRef, useState } from 'react';
import styles from './styles.module.scss';

export default function FittsLawDemo() {
  const [size, setSize] = useState('small'); // 'small' | 'large'
  const [pos, setPos] = useState({ top: '20%', left: '72%' });
  const [lastMs, setLastMs] = useState(null);
  const [history, setHistory] = useState({ small: [], large: [] });
  const startRef = useRef(Date.now());

  const targetPx = size === 'small' ? 28 : 64;

  const moveTarget = () => {
    const now = Date.now();
    const elapsed = now - startRef.current;
    if (elapsed > 80 && elapsed < 10000) {
      setLastMs(elapsed);
      setHistory((prev) => ({
        ...prev,
        [size]: [...prev[size].slice(-4), elapsed],
      }));
    }
    startRef.current = now;
    const top = Math.floor(15 + Math.random() * 55);
    const left = Math.floor(10 + Math.random() * 70);
    setPos({ top: `${top}%`, left: `${left}%` });
  };

  const avg = (arr) =>
    arr.length ? `${Math.round(arr.reduce((a, b) => a + b, 0) / arr.length)} ms` : '—';

  return (
    <div className={styles.demoBox}>
      <div className={styles.demoHeader}>
        <span className={styles.demoTitle}>Interactive Demo: Target Size &amp; Acquisition Time</span>
        <span className={styles.demoBadge}>Fitts&apos;s Law</span>
      </div>
      <p className={styles.demoDesc}>
        Switch between a small (28px) and large (64px) target and click the orange circle a few times to compare your average pointer movement time.
      </p>
      <div className={styles.controlsRow}>
        <button
          type="button"
          className={`${styles.btn} ${size === 'small' ? styles.btnActive : ''}`}
          onClick={() => {
            setSize('small');
            startRef.current = Date.now();
          }}
        >
          Small Target (28px)
        </button>
        <button
          type="button"
          className={`${styles.btn} ${size === 'large' ? styles.btnActive : ''}`}
          onClick={() => {
            setSize('large');
            startRef.current = Date.now();
          }}
        >
          Large Target (64px)
        </button>
      </div>
      <div className={styles.arena}>
        <button
          type="button"
          className={styles.targetBtn}
          onClick={moveTarget}
          style={{
            width: targetPx,
            height: targetPx,
            top: pos.top,
            left: pos.left,
          }}
        >
          Tap
        </button>
      </div>
      <div className={styles.statsRow}>
        <span>Last click: <strong>{lastMs ? `${lastMs} ms` : 'Click target'}</strong></span>
        <span>Avg (28px): <strong>{avg(history.small)}</strong></span>
        <span>Avg (64px): <strong>{avg(history.large)}</strong></span>
      </div>
    </div>
  );
}

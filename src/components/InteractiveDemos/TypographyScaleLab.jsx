import React, { useState } from 'react';
import styles from './styles.module.scss';

export default function TypographyScaleLab() {
  const [lineHeight, setLineHeight] = useState(1.6);
  const [measure, setMeasure] = useState(66);

  return (
    <div className={styles.demoBox}>
      <div className={styles.demoHeader}>
        <span className={styles.demoTitle}>Interactive Lab: Leading &amp; Reading Measure</span>
        <span className={styles.demoBadge}>Typography</span>
      </div>
      <p className={styles.demoDesc}>
        Tune line-height and line length (ch) together to feel why 1.5–1.65 leading at ~60–72ch reads effortlessly while cramped leading or 100ch lines strain eye tracking.
      </p>
      <div className={styles.rangeRow}>
        <label className={styles.rangeLabel}>
          <span>Line height (leading): <strong>{lineHeight.toFixed(2)}</strong></span>
          <input
            type="range"
            min="1.05"
            max="2.1"
            step="0.05"
            value={lineHeight}
            onChange={(e) => setLineHeight(Number(e.target.value))}
            className={styles.rangeInput}
          />
        </label>
        <label className={styles.rangeLabel}>
          <span>Line length (measure): <strong>{measure}ch</strong></span>
          <input
            type="range"
            min="36"
            max="92"
            step="2"
            value={measure}
            onChange={(e) => setMeasure(Number(e.target.value))}
            className={styles.rangeInput}
          />
        </label>
      </div>
      <div
        className={styles.disclosureCard}
        style={{
          maxWidth: `${measure}ch`,
          lineHeight,
          fontSize: '16px',
        }}
      >
        Good leading gives the eye an unmistakable track back to the left edge of the next line. Too tight and descenders collide; too wide and readers accidentally re-read lines they already finished.
      </div>
      <div className={styles.statsRow}>
        <span>Body sweet spot: <strong>1.45–1.65</strong></span>
        <span>Measure sweet spot: <strong>55–75ch</strong></span>
      </div>
    </div>
  );
}

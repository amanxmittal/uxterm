import React, { useState } from 'preact/compat';
import styles from './styles.module.scss';

export default function TypographyScaleLab() {
  const [lineHeight, setLineHeight] = useState(1.6);
  const [measure, setMeasure] = useState(66);

  return (
    <div className={styles.demoBox}>
      <div className={styles.demoHeader}>
        <span className={styles.demoTitle}>Try it: move the lines apart</span>
        <span className={styles.demoBadge}>Typography</span>
      </div>
      <p className={styles.demoDesc}>
        Move both sliders and read the text each time. Notice when your eye loses its place.
      </p>
      <div className={styles.rangeRow}>
        <label className={styles.rangeLabel}>
          <span>Space between lines: <strong>{lineHeight.toFixed(2)}</strong></span>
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
          <span>Line length: <strong>about {measure} characters</strong></span>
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
        When you reach the end of a line, your eye has to travel back and find the start of the next one. If the lines are too close, it lands on the wrong one. If they are too far apart, the paragraph stops feeling like one piece.
      </div>
      <div className={styles.statsRow}>
        <span>Good start for paragraphs: <strong>about 1.5</strong></span>
        <span>Comfortable line length: <strong>45 to 90 characters</strong></span>
      </div>
    </div>
  );
}

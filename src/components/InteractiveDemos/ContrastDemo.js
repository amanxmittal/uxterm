import React, { useState } from 'react';
import styles from './styles.module.scss';

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function luminance([r, g, b]) {
  const a = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

function contrastRatio(fg, bg) {
  const l1 = luminance(hexToRgb(fg));
  const l2 = luminance(hexToRgb(bg));
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export default function ContrastDemo() {
  const [fg, setFg] = useState('#0C3636');
  const [bg, setBg] = useState('#FFFFFF');

  const ratio = contrastRatio(fg, bg);
  const passAA = ratio >= 4.5;
  const passAALarge = ratio >= 3.0;
  const passAAA = ratio >= 7.0;

  return (
    <div className={styles.demoBox}>
      <div className={styles.demoHeader}>
        <span className={styles.demoTitle}>Interactive Demo: WCAG Color Contrast Checker</span>
        <span className={styles.demoBadge}>WCAG 2.2</span>
      </div>
      <p className={styles.demoDesc}>
        Adjust text and background colors to test whether a combination meets WCAG AA (4.5:1) or AAA (7.0:1) readability standards.
      </p>
      <div className={styles.controlsRow}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
          <input
            type="color"
            className={styles.colorInput}
            value={fg}
            onChange={(e) => setFg(e.target.value)}
          />
          Text ({fg})
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
          <input
            type="color"
            className={styles.colorInput}
            value={bg}
            onChange={(e) => setBg(e.target.value)}
          />
          Background ({bg})
        </label>
        <button
          type="button"
          className={styles.btn}
          onClick={() => {
            setFg('#F16B0C');
            setBg('#FFFFFF');
          }}
        >
          Test Brand Orange (#F16B0C)
        </button>
      </div>
      <div className={styles.contrastPreview} style={{ color: fg, backgroundColor: bg }}>
        <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>
          Sample Heading &amp; Interactive Label
        </div>
        <div style={{ fontSize: 14 }}>
          Normal body copy needs at least 4.5:1 contrast under WCAG AA to remain legible across screens and lighting conditions.
        </div>
      </div>
      <div className={styles.statsRow}>
        <span>Contrast Ratio: <strong>{ratio.toFixed(2)}:1</strong></span>
        <span>AA Normal (4.5:1): <strong>{passAA ? 'PASS' : 'FAIL'}</strong></span>
        <span>AA Large (3.0:1): <strong>{passAALarge ? 'PASS' : 'FAIL'}</strong></span>
        <span>AAA (7.0:1): <strong>{passAAA ? 'PASS' : 'FAIL'}</strong></span>
      </div>
    </div>
  );
}

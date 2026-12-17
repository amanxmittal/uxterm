import React, { useState } from 'preact/compat';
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
        <span className={styles.demoTitle}>Try it: can people read this?</span>
        <span className={styles.demoBadge}>WCAG 2.2</span>
      </div>
      <p className={styles.demoDesc}>
        Change the two colours and see if the text still passes the contrast rules.
      </p>
      <div className={styles.controlsRow}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 16 }}>
          <input
            type="color"
            className={styles.colorInput}
            value={fg}
            onChange={(e) => setFg(e.target.value)}
          />
          Text ({fg})
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 16 }}>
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
          Try orange on white
        </button>
      </div>
      <div className={styles.contrastPreview} style={{ color: fg, backgroundColor: bg }}>
        <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>
          Last bus leaves at 11:40
        </div>
        <div style={{ fontSize: 14 }}>
          Could you read this on your phone in bright sun? Normal text needs a contrast of at least 4.5 to 1.
        </div>
      </div>
      <div className={styles.statsRow}>
        <span>Contrast: <strong>{ratio.toFixed(2)}:1</strong></span>
        <span>Normal text (4.5:1): <strong>{passAA ? 'Pass' : 'Fail'}</strong></span>
        <span>Large text (3:1): <strong>{passAALarge ? 'Pass' : 'Fail'}</strong></span>
        <span>Strictest level (7:1): <strong>{passAAA ? 'Pass' : 'Fail'}</strong></span>
      </div>
    </div>
  );
}

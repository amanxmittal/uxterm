import React, { useState } from 'react';
import styles from './styles.module.scss';

const CORE_CONTROLS = [
  { label: 'Export resolution', value: '2x Retina (PNG)' },
  { label: 'Color profile', value: 'sRGB' },
];

const ADVANCED_CONTROLS = [
  { label: 'Interlace progressive pass', value: 'Off' },
  { label: 'Strip EXIF / camera metadata', value: 'On' },
  { label: 'Chroma subsampling', value: '4:4:4' },
  { label: 'Embedded ICC profile', value: 'Display P3' },
  { label: 'Quantization pass limit', value: '256 colors' },
];

export default function ProgressiveDisclosureLab() {
  const [staged, setStaged] = useState(true);
  const [expanded, setExpanded] = useState(false);

  const visibleCount = staged
    ? CORE_CONTROLS.length + (expanded ? ADVANCED_CONTROLS.length : 0)
    : CORE_CONTROLS.length + ADVANCED_CONTROLS.length;

  return (
    <div className={styles.demoBox}>
      <div className={styles.demoHeader}>
        <span className={styles.demoTitle}>Interactive Lab: Core vs. Exhaustive Exposure</span>
        <span className={styles.demoBadge}>Progressive Disclosure</span>
      </div>
      <p className={styles.demoDesc}>
        Switch between exposing every engineering setting upfront versus staging rare tuning options behind a secondary reveal.
      </p>
      <div className={styles.controlsRow}>
        <button
          type="button"
          className={`${styles.btn} ${staged ? styles.btnActive : ''}`}
          onClick={() => {
            setStaged(true);
            setExpanded(false);
          }}
        >
          Progressive (Core First)
        </button>
        <button
          type="button"
          className={`${styles.btn} ${!staged ? styles.btnActive : ''}`}
          onClick={() => setStaged(false)}
        >
          All Controls Exposed
        </button>
      </div>

      <div className={styles.disclosureCard}>
        {CORE_CONTROLS.map((row) => (
          <div key={row.label} className={styles.settingRow}>
            <span>{row.label}</span>
            <strong>{row.value}</strong>
          </div>
        ))}

        {staged && (
          <div>
            <button
              type="button"
              className={styles.btn}
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? 'Hide advanced export options ↑' : 'Show 5 advanced export options ↓'}
            </button>
          </div>
        )}

        {(!staged || expanded) &&
          ADVANCED_CONTROLS.map((row) => (
            <div key={row.label} className={styles.settingRow}>
              <span>{row.label}</span>
              <strong>{row.value}</strong>
            </div>
          ))}
      </div>

      <div className={styles.statsRow}>
        <span>Visible options on initial load: <strong>{visibleCount} / 7</strong></span>
        <span>Primary path noise: <strong>{staged && !expanded ? 'Minimal' : 'High'}</strong></span>
      </div>
    </div>
  );
}

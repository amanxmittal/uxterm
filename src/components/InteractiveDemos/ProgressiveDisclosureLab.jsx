import React, { useState } from 'react';
import styles from './styles.module.scss';

const CORE_CONTROLS = [
  { label: 'Copies', value: '1' },
  { label: 'Pages', value: 'All' },
];

const ADVANCED_CONTROLS = [
  { label: 'Paper size', value: 'A4' },
  { label: 'Print on both sides', value: 'Off' },
  { label: 'Margins', value: 'Normal' },
  { label: 'Pages per sheet', value: '1' },
  { label: 'Scale', value: '100%' },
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
        <span className={styles.demoTitle}>Try it: a print window, two ways</span>
        <span className={styles.demoBadge}>Progressive Disclosure</span>
      </div>
      <p className={styles.demoDesc}>
        Most people only want to print. See how it feels when the rare settings wait one step away, and when everything is shown at once.
      </p>
      <div className={styles.controlsRow}>
        <button
          type="button"
          aria-pressed={staged}
          className={`${styles.btn} ${staged ? styles.btnActive : ''}`}
          onClick={() => {
            setStaged(true);
            setExpanded(false);
          }}
        >
          Main settings first
        </button>
        <button
          type="button"
          aria-pressed={!staged}
          className={`${styles.btn} ${!staged ? styles.btnActive : ''}`}
          onClick={() => setStaged(false)}
        >
          Everything at once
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
              aria-expanded={expanded}
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? 'Hide paper and layout settings' : 'Paper and layout settings'}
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
        <span>Settings on show: <strong>{visibleCount} of 7</strong></span>
      </div>
    </div>
  );
}

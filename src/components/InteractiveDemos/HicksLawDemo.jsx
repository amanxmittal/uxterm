import React, { useRef, useState } from 'react';
import styles from './styles.module.scss';

const GROUPS = [
  {
    name: 'Account',
    items: ['Profile', 'Security', 'Billing', 'Team'],
  },
  {
    name: 'Workspace',
    items: ['Projects', 'Templates', 'Exports', 'Trash'],
  },
  {
    name: 'Support',
    items: ['Docs', 'Changelog', 'Shortcuts', 'Contact'],
  },
];

const ALL_ITEMS = GROUPS.flatMap((g) => g.items);

export default function HicksLawDemo() {
  const [mode, setMode] = useState('flat'); // 'flat' | 'grouped'
  const [goal, setGoal] = useState('Billing');
  const [resultMs, setResultMs] = useState(null);
  const startRef = useRef(Date.now());

  const startRound = (nextMode) => {
    const pick = ALL_ITEMS[Math.floor(Math.random() * ALL_ITEMS.length)];
    setMode(nextMode);
    setGoal(pick);
    setResultMs(null);
    startRef.current = Date.now();
  };

  const handleSelect = (item) => {
    if (item === goal) {
      setResultMs(Date.now() - startRef.current);
      const nextGoal = ALL_ITEMS[(ALL_ITEMS.indexOf(goal) + 5) % ALL_ITEMS.length];
      setTimeout(() => {
        setGoal(nextGoal);
        startRef.current = Date.now();
      }, 650);
    }
  };

  return (
    <div className={styles.demoBox}>
      <div className={styles.demoHeader}>
        <span className={styles.demoTitle}>Interactive Demo: Flat vs. Categorized Choices</span>
        <span className={styles.demoBadge}>Hick&apos;s Law</span>
      </div>
      <p className={styles.demoDesc}>
        Find and click: <strong>{goal}</strong>. Compare scanning 12 ungrouped options versus 3 scannable groups.
      </p>
      <div className={styles.controlsRow}>
        <button
          type="button"
          className={`${styles.btn} ${mode === 'flat' ? styles.btnActive : ''}`}
          onClick={() => startRound('flat')}
        >
          12 Flat Options
        </button>
        <button
          type="button"
          className={`${styles.btn} ${mode === 'grouped' ? styles.btnActive : ''}`}
          onClick={() => startRound('grouped')}
        >
          3 Grouped Categories
        </button>
      </div>

      {mode === 'flat' ? (
        <div className={styles.menuGrid}>
          {[...ALL_ITEMS].sort().map((item) => (
            <button
              key={item}
              type="button"
              className={styles.btn}
              onClick={() => handleSelect(item)}
            >
              {item}
            </button>
          ))}
        </div>
      ) : (
        <div className={styles.catGroups}>
          {GROUPS.map((group) => (
            <div key={group.name} className={styles.catCard}>
              <div className={styles.catLabel}>{group.name}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {group.items.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={styles.btn}
                    onClick={() => handleSelect(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className={styles.statsRow}>
        <span>
          Last find time: <strong>{resultMs !== null ? `${resultMs} ms` : 'Select the target item above'}</strong>
        </span>
      </div>
    </div>
  );
}

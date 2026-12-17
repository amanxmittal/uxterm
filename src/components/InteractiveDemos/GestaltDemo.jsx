import React, { useState } from 'preact/compat';
import styles from './styles.module.scss';

export default function GestaltDemo() {
  const [law, setLaw] = useState('none'); // 'none' | 'proximity' | 'similarity'

  const dots = Array.from({ length: 16 }, (_, i) => i);

  return (
    <div className={styles.demoBox}>
      <div className={styles.demoHeader}>
        <span className={styles.demoTitle}>Try it: how many groups do you see?</span>
        <span className={styles.demoBadge}>Grouping</span>
      </div>
      <p className={styles.demoDesc}>
        The same 16 dots each time. Change the space between them, or how they look, and your eye finds groups by itself.
      </p>
      <div className={styles.controlsRow}>
        <button
          type="button"
          aria-pressed={law === 'none'}
          className={`${styles.btn} ${law === 'none' ? styles.btnActive : ''}`}
          onClick={() => setLaw('none')}
        >
          All the same
        </button>
        <button
          type="button"
          aria-pressed={law === 'proximity'}
          className={`${styles.btn} ${law === 'proximity' ? styles.btnActive : ''}`}
          onClick={() => setLaw('proximity')}
        >
          Change the space
        </button>
        <button
          type="button"
          aria-pressed={law === 'similarity'}
          className={`${styles.btn} ${law === 'similarity' ? styles.btnActive : ''}`}
          onClick={() => setLaw('similarity')}
        >
          Change the look
        </button>
      </div>

      <div
        className={styles.gestaltGrid}
        style={{
          columnGap: law === 'proximity' ? '26px' : '12px',
          rowGap: '12px',
          gridTemplateColumns:
            law === 'proximity' ? '24px 24px 24px 24px' : 'repeat(4, 24px)',
        }}
      >
        {dots.map((i) => {
          const col = i % 4;
          const isSecondGroup = col >= 2;
          const marginLeft = law === 'proximity' && col === 2 ? 12 : 0;
          const bg =
            law === 'similarity' && isSecondGroup
              ? 'var(--ink-primary)'
              : 'var(--accent-fill)';
          const radius = law === 'similarity' && isSecondGroup ? '4px' : '50%';
          return (
            <div
              key={i}
              className={styles.dot}
              style={{
                backgroundColor: bg,
                borderRadius: radius,
                transform: marginLeft ? `translateX(${marginLeft}px)` : undefined,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

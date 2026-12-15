import React, { useState } from 'react';
import styles from './styles.module.scss';

export default function GestaltDemo() {
  const [law, setLaw] = useState('none'); // 'none' | 'proximity' | 'similarity'

  const dots = Array.from({ length: 16 }, (_, i) => i);

  return (
    <div className={styles.demoBox}>
      <div className={styles.demoHeader}>
        <span className={styles.demoTitle}>Interactive Demo: Proximity &amp; Similarity</span>
        <span className={styles.demoBadge}>Gestalt Grouping</span>
      </div>
      <p className={styles.demoDesc}>
        Toggle how spacing (Proximity) or color/shape (Similarity) causes your brain to immediately perceive distinct groups.
      </p>
      <div className={styles.controlsRow}>
        <button
          type="button"
          className={`${styles.btn} ${law === 'none' ? styles.btnActive : ''}`}
          onClick={() => setLaw('none')}
        >
          Uniform Grid
        </button>
        <button
          type="button"
          className={`${styles.btn} ${law === 'proximity' ? styles.btnActive : ''}`}
          onClick={() => setLaw('proximity')}
        >
          Proximity (2 Columns)
        </button>
        <button
          type="button"
          className={`${styles.btn} ${law === 'similarity' ? styles.btnActive : ''}`}
          onClick={() => setLaw('similarity')}
        >
          Similarity (2 Colors &amp; Shapes)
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
              ? 'var(--global-colors-picton)'
              : 'var(--global-colors-mandy)';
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

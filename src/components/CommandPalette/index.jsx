import React, { useEffect, useRef, useState } from 'preact/compat';
import Results from '../TermSearch/Results';
import { useTermSearch } from '../TermSearch/useTermSearch';
import styles from './styles.module.scss';

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef(null);
  const search = useTermSearch({ idPrefix: 'search-result', limit: 8 });

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const onOpenEvent = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('uxterm:open-search', onOpenEvent);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('uxterm:open-search', onOpenEvent);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) {
      search.setQuery('');
      search.load();
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label="Search UX terms"
      onClose={() => setOpen(false)}
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className={styles.modal}>
        <div className={styles.inputRow}>
          <input
            {...search.inputProps}
            aria-label="Search by name, or describe a problem"
            className={styles.input}
            placeholder="Name or problem"
          />
          <button type="button" className={styles.closeBtn} onClick={() => setOpen(false)} aria-label="Close search">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        {!search.query.trim() && search.status !== 'failed' && (
          <p className="term-results__note">Type a term, or say what’s wrong, such as “buttons are hard to tap”.</p>
        )}
        <Results idPrefix="search-result" search={search} onPick={() => setOpen(false)} />
      </div>
    </dialog>
  );
}

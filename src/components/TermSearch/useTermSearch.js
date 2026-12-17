import { useEffect, useMemo, useState } from 'preact/compat';
import { searchTerms } from '../../lib/searchTerms';

// Fetched the first time someone searches, then kept for the visit.
let termsRequest;
const loadTerms = () => {
  termsRequest ??= fetch('/search.json')
    .then((res) => {
      if (!res.ok) throw new Error(`Search data: ${res.status}`);
      return res.json();
    })
    .catch((error) => {
      termsRequest = undefined;
      throw error;
    });
  return termsRequest;
};

// Shared by the search on the homepage and the one in the header.
export function useTermSearch({ idPrefix, limit }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [terms, setTerms] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | ready | failed

  const load = () => {
    if (status === 'ready') return;
    loadTerms().then(
      (data) => {
        setTerms(data);
        setStatus('ready');
      },
      () => setStatus('failed')
    );
  };

  const results = useMemo(() => searchTerms(terms, query, limit), [terms, query, limit]);

  useEffect(() => setActiveIndex(0), [results]);

  useEffect(() => {
    if (activeIndex) document.getElementById(`${idPrefix}-${activeIndex}`)?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, idPrefix]);

  const onKeyDown = (e) => {
    if (!results.length) return;
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (step) {
      e.preventDefault();
      setActiveIndex((i) => (i + step + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      window.location.href = results[activeIndex].slug;
    }
  };

  const inputProps = {
    type: 'text',
    role: 'combobox',
    autoComplete: 'off',
    'aria-autocomplete': 'list',
    'aria-expanded': results.length > 0,
    'aria-controls': `${idPrefix}-list`,
    'aria-activedescendant': results.length ? `${idPrefix}-${activeIndex}` : undefined,
    value: query,
    onChange: (e) => setQuery(e.target.value),
    onKeyDown,
  };

  return { query, setQuery, results, status, load, inputProps, activeIndex, setActiveIndex };
}

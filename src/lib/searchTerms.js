// Ranks terms for a query that may be a name ("hick") or a problem ("people can't decide").

const STOP_WORDS = new Set(
  'a an and are as at be but by can cant do does dont for from get has have how i im in is isnt it its keep make me my need not of on or our people should show so that the their them they this to too use user users want we what when where which who why will with without you your'.split(
    ' '
  )
);

const clean = (text) =>
  (text || '')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

// Folds simple endings together, so "choosing", "choose" and "chooses" match.
const stem = (word) => {
  if (word.length < 4) return word;
  return word
    .replace(/ies$/, 'y')
    .replace(/(ing|ed|es|s|ly)$/, '')
    .replace(/e$/, '')
    .replace(/(.)\1$/, '$1');
};

const toWords = (text) => clean(text).split(' ').filter(Boolean).map(stem);

// How much a word counts in each field.
const FIELDS = [
  ['title', 6],
  ['situations', 5],
  ['summary', 3],
  ['topics', 1],
  ['more', 1],
];

const indexes = new WeakMap();

function getIndex(terms) {
  if (!indexes.has(terms)) {
    const spread = new Map();
    const entries = terms.map((term) => {
      const weights = new Map();
      FIELDS.forEach(([field, weight]) => {
        toWords([term[field]].flat().join(' ')).forEach((word) => {
          if (!weights.has(word)) weights.set(word, weight);
        });
      });
      weights.forEach((_, word) => spread.set(word, (spread.get(word) ?? 0) + 1));
      return {
        term,
        title: clean(term.title),
        situations: (term.situations ?? []).map((text) => ({ text: clean(text), words: new Set(toWords(text)) })),
        weights,
      };
    });
    indexes.set(terms, { entries, spread });
  }
  return indexes.get(terms);
}

export function searchTerms(terms, query, limit = 8) {
  const q = clean(query);
  if (!q || !terms.length) return [];
  const { entries, spread } = getIndex(terms);

  const raw = q.split(' ');
  const useful = raw.filter((word) => !STOP_WORDS.has(word));
  const words = (useful.length ? useful : raw).map(stem);
  const allWords = raw.map(stem);
  // The last word may still be half typed.
  const typing = raw.at(-1);

  // Rare words say more about the problem than common ones. Words we never use say little.
  const rarity = words.map((word) => (spread.has(word) ? Math.log(1 + terms.length / spread.get(word)) : 1.5));
  const total = rarity.reduce((a, b) => a + b, 0);

  const ranked = entries
    .map(({ term, title, situations, weights }) => {
      let score = 0;
      let covered = 0;
      words.forEach((word, i) => {
        let weight = weights.get(word) ?? 0;
        if (!weight && i === words.length - 1 && typing.length > 2) {
          weights.forEach((w, known) => {
            if (known.startsWith(typing)) weight = Math.max(weight, w * 0.8);
          });
        }
        if (!weight) return;
        score += weight * rarity[i];
        covered += rarity[i];
      });

      // Several words from the same everyday problem is a strong sign. Small words count a little here.
      const together = Math.max(
        0,
        ...situations.map((situation) => {
          const shared = words.filter((word) => situation.words.has(word)).length;
          return shared ? shared * 6 + allWords.filter((word) => situation.words.has(word)).length * 2 : 0;
        })
      );
      if (together > 10) score += together;
      if (situations.some(({ text }) => text === q)) score += 80;

      if (title.startsWith(q)) score += 100;
      else if (q.length > 2 && title.includes(q)) score += 60;

      const enough = covered / total >= 0.5 || title.includes(q);
      return { term, score: enough ? score * (0.5 + covered / total) : 0 };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score);

  // Drop results far weaker than the best one.
  return ranked
    .filter(({ score }) => score > ranked[0].score * 0.2)
    .slice(0, limit)
    .map(({ term }) => term);
}

import { useSyncExternalStore } from 'preact/compat';

// Every item sits on one shelf by kind and one by meal. The two ways cross completely,
// so no pair of items shares a shelf in both.
export const ITEMS = [
  { id: 'mango', kind: 0, meal: 2 },
  { id: 'milk', kind: 1, meal: 0 },
  { id: 'rice', kind: 2, meal: 1 },
  { id: 'cheese', kind: 1, meal: 1 },
  { id: 'banana', kind: 0, meal: 0 },
  { id: 'biscuits', kind: 2, meal: 2 },
  { id: 'tomato', kind: 0, meal: 1 },
  { id: 'bread', kind: 2, meal: 0 },
  { id: 'ice cream', kind: 1, meal: 2 },
];

export const WAYS = {
  kind: { who: 'The shopkeeper', how: 'by what it is', shelves: ['Fruit and veg', 'Dairy', 'Grains'] },
  meal: { who: 'The cook', how: 'by when you eat it', shelves: ['Breakfast', 'Dinner', 'Treats'] },
};

const PAIRS = ITEMS.flatMap((a, i) => ITEMS.slice(i + 1).map((b) => [a, b]));

// How closely a visitor's shelves match one way: shared pairs out of all pairs either of them made.
export function match(shelfOf, way) {
  let shared = 0;
  let either = 0;
  PAIRS.forEach(([a, b]) => {
    const yours = shelfOf[a.id] === shelfOf[b.id];
    const theirs = a[way] === b[way];
    if (yours && theirs) shared += 1;
    if (yours || theirs) either += 1;
  });
  return { shared, score: shared / either };
}

// The visitor's finished shelves, shared between the shop and the agreement grid.
let yours = null;
const listeners = new Set();

export function saveSort(shelfOf) {
  yours = shelfOf;
  listeners.forEach((listener) => listener());
}

export function useYourSort() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => yours,
    () => null
  );
}

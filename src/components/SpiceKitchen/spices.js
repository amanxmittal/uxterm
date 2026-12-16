// The seven bowls of a masala dabba. `look` is all a screen reader says once the names are off.
export const SPICES = [
  { id: 'turmeric', name: 'Turmeric', color: '#eda612', look: 'Bright yellow' },
  { id: 'coriander', name: 'Coriander', color: '#b09552', look: 'Light brown' },
  { id: 'garam', name: 'Garam masala', color: '#6d4424', look: 'Dark brown' },
  { id: 'mango', name: 'Dried mango', color: '#c8a871', look: 'Pale brown' },
  { id: 'chilli', name: 'Chilli', color: '#c5281c', look: 'Bright red' },
  { id: 'cumin', name: 'Cumin', color: '#8e6736', look: 'Brown' },
  { id: 'ginger', name: 'Dried ginger', color: '#e3cf9e', look: 'Cream' },
];

const BRIGHT = ['turmeric', 'chilli'];
const ROUND = 5;

export const shuffle = (list) => {
  const next = [...list];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
};

// One bright spice and four brown ones every time, so both rounds are equally hard.
export const pickRecipe = () => {
  const bright = shuffle(SPICES.filter(({ id }) => BRIGHT.includes(id))).slice(0, 1);
  const brown = shuffle(SPICES.filter(({ id }) => !BRIGHT.includes(id))).slice(0, ROUND - 1);
  return shuffle([...bright, ...brown]);
};

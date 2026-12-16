// Fits a term's name onto a signboard the way a sign painter would: one letter height,
// and every line stretched or squeezed to fill the board.
// Widths are Anek Latin ExtraBold advances, in 1/1000 em, at 75%, 100% and 125% stretch.
import WIDTHS from './anekWidths.json';

const LINE_HEIGHT = 0.92;
const STRETCH = [75, 100, 125];
const BOARD = 98; // percent of the board's width, leaving room for rounding

function lineWidth(text, stretch) {
  const at = (i) => [...text].reduce((sum, ch) => sum + (WIDTHS[ch] ?? WIDTHS["'"])[i], 0) / 1000;
  const i = stretch < 100 ? 0 : 1;
  const t = (stretch - STRETCH[i]) / 25;
  return at(i) * (1 - t) + at(i + 1) * t;
}

function stretchToFill(text, size) {
  let best = STRETCH[0];
  for (let stretch = 75; stretch <= 125; stretch += 1) {
    if (lineWidth(text, stretch) * size <= BOARD) best = stretch;
  }
  return best;
}

function waysToBreak(words, maxLines) {
  if (words.length === 0) return [[]];
  if (maxLines === 0) return [];
  return words.flatMap((_, i) =>
    waysToBreak(words.slice(i + 1), maxLines - 1).map((rest) => [words.slice(0, i + 1), ...rest])
  );
}

// Typewriter quotes look wrong at this size.
export const curly = (text) => text.replace(/(^|\s)'/g, '$1‘').replace(/'/g, '’');

/** maxHeight is a percentage of the board's width. */
export function fitSign(title, { maxHeight, maxLines }) {
  const options = waysToBreak(title.split(' '), maxLines).map((lines) => {
    const texts = lines.map((words) => words.join(' '));
    const size = Math.min(
      maxHeight / (texts.length * LINE_HEIGHT),
      ...texts.map((text) => BOARD / lineWidth(text, 75))
    );
    const stretches = texts.map((text) => stretchToFill(text, size));
    const emptiest = Math.min(
      ...texts.map((text, i) => (lineWidth(text, stretches[i]) * size) / BOARD)
    );
    return { lines, size, stretches, score: size * (0.35 + 0.65 * emptiest) };
  });
  return options.reduce((a, b) => (b.score > a.score ? b : a));
}

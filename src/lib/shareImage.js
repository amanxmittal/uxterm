// Draws the picture people see when a page is shared: a hand-painted sign, 1200 × 630.
// Letters are turned into shapes with the site's own fonts, so the build machine needs none installed.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as fontkit from 'fontkit';
import sharp from 'sharp';
import { SITE_NAME } from '../data/site.mjs';
import { curly, fitSign } from './signboard';

export const SHARE_WIDTH = 1200;
export const SHARE_HEIGHT = 630;

// Share apps can't read CSS, so the daytime paints of each world are repeated here.
// Keep them in step with topics.scss, street-world.scss and each world's own file.
const PAINTS = {
  'ux-laws-psychology': ['#ffc233', '#571c00'],
  'user-research': ['#8fdd9d', '#053b20'],
  'information-architecture': ['#a6d3ff', '#0c2763'],
  'ui-visual-design': ['#ff9670', '#4b0a14'],
  'testing-validation': ['#d4bdff', '#34106b'],
  'product-strategy': ['#dbe553', '#293300'],
  'accessibility-ethics': ['#7ce2e6', '#00343d'],
  canteen: ['#ffc2d4', '#8f0c1c'],
  fair: ['#5ecbf5', '#10133f'],
  market: ['#ff9a2e', '#2e0a3c'],
  grocer: ['#4cc973', '#062818'],
  workshop: ['#c4a5ff', '#21104d'],
  kitchen: ['#54d1c2', '#4a0d12'],
  tiffin: ['#2c50dc', '#fff3d6'],
  street: ['#ffd028', '#0b3434'],
  parrot: ['#ff6a4d', '#2a0712'],
};

// Worlds whose signs have their own lettering, with its weight.
const SIGN_FONTS = {
  canteen: 'rozha-one-latin-400',
  fair: 'shrikhand-latin-400',
  market: 'rakkas-latin-400',
  grocer: 'modak-latin-400',
  workshop: 'gajraj-one-latin-400',
  kitchen: 'yatra-one-latin-400',
  tiffin: 'ranga-latin-700',
};

const open = (path) => fontkit.create(readFileSync(join(process.cwd(), path)));
const cache = new Map();
const once = (key, make) => {
  if (!cache.has(key)) cache.set(key, make());
  return cache.get(key);
};

const anek = (wght, wdth) =>
  once(`anek ${wght} ${wdth}`, () =>
    once('anek', () => open('public/fonts/AnekLatin-subset.woff2')).getVariation({ wght, wdth })
  );
const signFont = (name) =>
  once(name, () => open(`node_modules/@fontsource/${name.split('-latin')[0]}/files/${name}-normal.woff2`));

const measure = (font, text) => font.layout(text).advanceWidth / font.unitsPerEm;

// The space the painted letters really take up, without the empty room fonts leave around them.
function inkBox(font, text) {
  const { glyphs, positions } = font.layout(text);
  let x = 0;
  const box = { left: Infinity, right: -Infinity, top: -Infinity, bottom: Infinity };
  glyphs.forEach((glyph, i) => {
    const b = glyph.path.bbox;
    if (Number.isFinite(b.minX)) {
      box.left = Math.min(box.left, x + b.minX);
      box.right = Math.max(box.right, x + b.maxX);
      box.top = Math.max(box.top, b.maxY);
      box.bottom = Math.min(box.bottom, b.minY);
    }
    x += positions[i].xAdvance;
  });
  return Object.fromEntries(Object.entries(box).map(([side, n]) => [side, n / font.unitsPerEm]));
}

function drawText(font, text, { x, y, size, fill }) {
  const scale = size / font.unitsPerEm;
  const { glyphs, positions } = font.layout(text);
  let pen = 0;
  const letters = glyphs.map((glyph, i) => {
    const { xAdvance, xOffset, yOffset } = positions[i];
    const path = `<path transform="translate(${pen + xOffset} ${yOffset})" d="${glyph.path.toSVG()}"/>`;
    pen += xAdvance;
    return path;
  });
  return `<g fill="${fill}" transform="translate(${x} ${y}) scale(${scale} ${-scale})">${letters.join('')}</g>`;
}

function wrap(font, text, size, width) {
  const lines = [''];
  for (const word of text.split(' ')) {
    const longer = `${lines.at(-1)} ${word}`.trim();
    if (measure(font, longer) * size <= width) lines[lines.length - 1] = longer;
    else lines.push(word);
  }
  return lines;
}

// Breaks the answer into lines of similar length, so no word is left alone at the end.
function balance(font, text, size, width) {
  const lines = wrap(font, text, size, width);
  for (let narrower = width; narrower > width * 0.2; narrower -= 10) {
    const next = wrap(font, text, size, narrower);
    if (next.length > lines.length) return wrap(font, text, size, narrower + 10);
  }
  return lines;
}

const MARGIN = 48;
const PAD = { x: 44, y: 40 };

/** Returns each line of the sign with its font and letter size. */
function layOutSign(title, world, width, height) {
  if (SIGN_FONTS[world]) {
    const font = signFont(SIGN_FONTS[world]);
    const words = title.split(' ');
    const ways = [[title]];
    for (let i = 1; i < words.length; i += 1) ways.push([words.slice(0, i).join(' '), words.slice(i).join(' ')]);
    const sized = ways.map((lines) => {
      const boxes = lines.map((line) => inkBox(font, line));
      const tall = Math.max(...boxes.map((b) => b.top - b.bottom));
      const size = Math.min(
        ...boxes.map((b) => width / (b.right - b.left)),
        height / (tall * lines.length + 0.08 * (lines.length - 1))
      );
      return { size, lines: lines.map((text) => ({ text, font })) };
    });
    return sized.reduce((a, b) => (b.size > a.size ? b : a));
  }
  const sign = fitSign(title, { maxHeight: (height / width) * 100 * 1.3, maxLines: 3 });
  return {
    size: (sign.size * width) / 100,
    lines: sign.lines.map((words, i) => ({ text: words.join(' '), font: anek(800, sign.stretches[i]) })),
  };
}

export async function drawShareImage({ title, line, world }) {
  const [paint, ink] = PAINTS[world];
  const text = anek(700, 100);
  const inner = SHARE_WIDTH - 2 * MARGIN;

  // The answer sits at the bottom, with the site's name under it.
  const answer = curly(line.replace(/\.$/, ''));
  const size = [46, 42, 38].find((s) => wrap(text, answer, s, inner).length <= 2) ?? 34;
  const answerLines = balance(text, answer, size, inner);
  const leading = size * 1.16;
  const nameY = SHARE_HEIGHT - 46;
  const lastLineY = nameY - 62;
  const firstLineY = lastLineY - leading * (answerLines.length - 1);

  const board = { x: MARGIN, y: MARGIN, w: inner, h: firstLineY - size * 0.72 - 34 - MARGIN };
  const face = { w: board.w - 2 * PAD.x, h: board.h - 2 * PAD.y };
  const sign = layOutSign(curly(title), world, face.w, face.h);

  // Stack the painted letters and centre the whole block on the board.
  const boxes = sign.lines.map(({ font, text: t }) => inkBox(font, t));
  const gap = sign.lines.length > 1 ? sign.size * 0.12 : 0;
  const capTop = Math.max(...boxes.map((b) => b.top));
  const drop = Math.max(...boxes.slice(0, -1).map((b) => -Math.min(b.bottom, 0)), 0);
  const step = (capTop + drop) * sign.size + gap;
  const last = boxes.at(-1);
  const blockHeight = step * (boxes.length - 1) + (capTop - Math.min(last.bottom, 0)) * sign.size;
  const shrink = Math.min(1, face.h / blockHeight);
  const top = board.y + (board.h - blockHeight * shrink) / 2;

  const letters = sign.lines.map(({ font, text: t }, i) =>
    drawText(font, t, {
      x: board.x + PAD.x - boxes[i].left * sign.size * shrink,
      y: top + (capTop * sign.size + step * i) * shrink,
      size: sign.size * shrink,
      fill: paint,
    })
  );

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${SHARE_WIDTH}" height="${SHARE_HEIGHT}">
    <rect width="100%" height="100%" fill="${paint}"/>
    <rect x="${board.x}" y="${board.y}" width="${board.w}" height="${board.h}" rx="22" fill="${ink}"/>
    <rect x="${board.x + 13}" y="${board.y + 13}" width="${board.w - 26}" height="${board.h - 26}" rx="11" fill="none" stroke="${paint}" stroke-width="3"/>
    ${letters.join('')}
    ${answerLines.map((l, i) => drawText(text, l, { x: MARGIN, y: firstLineY + leading * i, size, fill: ink })).join('')}
    ${title === SITE_NAME ? '' : drawText(anek(800, 75), SITE_NAME, { x: MARGIN, y: nameY, size: 40, fill: ink })}
  </svg>`;

  return sharp(Buffer.from(svg)).png({ palette: true, colours: 64 }).toBuffer();
}

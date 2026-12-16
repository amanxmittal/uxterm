// Dishes are drawn from simple shapes. All numbers are percentages of the plate.
// shape(x, y, width, height, colour, corner radius, rotation, kind)
const P = (x, y, w, h, c, r = '50%', a = 0, kind = 'box') => ({ x, y, w, h, c, r, a, kind });
const B = (x, y, d, c) => [P(x, y, d, d, '#9aa4a7'), P(x + d * 0.04, y + d * 0.02, d * 0.92, d * 0.92, '#fbfcfb'), P(x + d * 0.12, y + d * 0.1, d * 0.76, d * 0.76, c)];
const D = (c, s, pts) => pts.map((p) => P(p[0], p[1], s, s * 0.8, c, '50%', p[0] * 7));
const TRI = 'triangle';
const GOLD = '#e39a2d', WHITE = '#fffaf0', GREEN = '#4f8a3a', RED = '#c8411c', YEL = '#f3c33b', BREAD = '#e2b066', CHAR = '#a8692c', BUTTER = '#ffe794';
export const DISHES = [
  ['Masala dosa', 'crisp rice crepe, potato', [P(9, 29, 82, 24, GOLD, '12px', -12), P(12, 34, 76, 4, '#f4bf62', '9px', -12), P(13, 45, 74, 3, '#b96d17', '9px', -12), B(52, 54, 25, WHITE), B(26, 58, 23, RED)]],
  ['Chole bhature', 'chickpeas, fried bread', [P(14, 15, 50, 46, '#e9ab45'), P(22, 21, 24, 12, '#f8d58a', '50%', -20), B(40, 39, 44, '#8a3f14'), D('#dba35c', 8, [[52, 50], [62, 52], [56, 61], [67, 63], [60, 70]])]],
  ['Rajma chawal', 'kidney beans and rice', [P(15, 17, 52, 50, WHITE), D('#e5dcc6', 5, [[26, 28], [38, 24], [32, 40], [22, 42], [48, 30]]), B(40, 40, 44, '#8c2b16'), D('#c9603e', 9, [[52, 52], [63, 54], [56, 63], [67, 65]])]],
  ['Pav bhaji', 'mashed veg, buttered buns', [P(15, 20, 33, 30, '#d98e36', '32%', -10), P(44, 14, 33, 30, '#e09b43', '32%', 8), P(20, 24, 18, 8, '#f1bf78', '50%', -10), P(50, 18, 18, 8, '#f1bf78', '50%', 8), B(32, 43, 44, '#cf4a1c'), P(48, 58, 12, 10, BUTTER, '2px', 20)]],
  ['Aloo paratha', 'potato-stuffed flatbread', [P(14, 14, 72, 72, BREAD), P(17, 15, 66, 66, '#edc383'), D(CHAR, 10, [[28, 30], [56, 26], [66, 48], [34, 60], [54, 66], [24, 46]]), P(45, 43, 15, 13, BUTTER, '3px', 18)]],
  ['Idli sambar', 'rice cakes, lentil stew', [P(15, 28, 33, 31, '#e5dcc6'), P(15, 26, 33, 30, WHITE), P(42, 15, 33, 31, '#e5dcc6'), P(42, 13, 33, 30, WHITE), B(42, 45, 40, '#d9762a'), D(GREEN, 6, [[56, 58], [66, 64], [58, 70]])]],
  ['Veg thali', 'a plate of everything', [P(36, 37, 28, 26, WHITE), B(38, 12, 24, RED), B(63, 30, 24, GREEN), B(55, 60, 24, YEL), B(22, 60, 24, '#8c2b16'), B(13, 30, 24, WHITE)]],
  ['Samosa', 'fried potato pastry', [P(14, 18, 46, 44, GOLD, '6px', -14, TRI), P(27, 27, 18, 24, '#f4bf62', '6px', -14, TRI), P(42, 34, 44, 42, '#d98724', '6px', 16, TRI), P(54, 42, 17, 23, '#efb04e', '6px', 16, TRI), B(22, 61, 22, GREEN)]],
  ['Poha', 'spiced flattened rice', [P(18, 20, 64, 60, YEL), P(24, 22, 48, 40, '#f9d769'), D(GREEN, 6, [[34, 34], [56, 30], [64, 50], [42, 60]]), D('#b5652a', 8, [[46, 42], [30, 50], [58, 62]])]],
  ['Upma', 'savoury semolina', [P(20, 20, 60, 60, '#efdcae'), P(26, 22, 44, 40, '#f9ecca'), D(GREEN, 6, [[34, 36], [60, 34], [48, 62]]), D(RED, 6, [[48, 30], [64, 54], [32, 54]])]],
  ['Kadhi chawal', 'yogurt curry and rice', [P(15, 17, 52, 50, WHITE), B(38, 38, 46, '#f0bd2f'), D('#c98420', 12, [[50, 52], [62, 60]]), P(57, 49, 12, 3, GREEN, '9px', 30)]],
  ['Dal makhani', 'creamy black lentils', [B(17, 17, 66, '#5c2415'), P(34, 40, 32, 7, WHITE, '9px', -24), P(40, 52, 24, 5, WHITE, '9px', -24), P(56, 34, 9, 6, GREEN, '50% 0', 10)]],
  ['Veg pulao', 'rice with vegetables', [P(17, 20, 66, 60, '#f0d58c'), P(23, 22, 50, 42, '#f8e6b2'), D(GREEN, 7, [[32, 34], [54, 30], [62, 56], [40, 64]]), D('#e5762a', 8, [[44, 42], [66, 42], [28, 52]])]],
  ['Paneer roll', 'cheese wrap', [P(15, 24, 64, 21, BREAD, '30px', -20), P(62, 14, 16, 19, RED, '50%', -20), P(66, 17, 8, 8, WHITE, '2px', 10), P(20, 54, 64, 21, BREAD, '30px', -20), P(67, 44, 16, 19, RED, '50%', -20), P(71, 48, 8, 8, WHITE, '2px', 10)]],
  ['Vada pav', 'potato fritter in a bun', [P(20, 44, 60, 32, '#d98e36', '40%'), P(22, 40, 56, 12, GREEN, '40%'), P(26, 30, 48, 26, GOLD), P(20, 18, 60, 28, '#e09b43', '50% 50% 20% 20%'), P(30, 21, 26, 8, '#f1bf78')]],
  ['Uttapam', 'thick rice pancake', [P(16, 16, 68, 68, '#dcb977'), P(19, 17, 62, 62, '#f6e3b8'), D(RED, 9, [[34, 32], [58, 34], [48, 54], [28, 54]]), D(GREEN, 7, [[48, 26], [62, 54], [40, 44], [44, 68]])]],
  ['Bread pakora', 'fried stuffed bread', [P(13, 20, 50, 46, GOLD, '4px', -10, TRI), P(38, 32, 50, 46, '#cf7f20', '4px', 14, TRI), P(52, 44, 20, 22, '#efb04e', '4px', 14, TRI), B(19, 62, 20, RED)]],
  ['Chowmein', 'stir-fried noodles', [P(18, 20, 64, 60, '#c98a35'), P(22, 32, 54, 5, '#f0c878', '9px', 12), P(24, 44, 52, 5, '#f0c878', '9px', -14), P(26, 56, 48, 5, '#f0c878', '9px', 10), P(32, 26, 38, 5, '#f0c878', '9px', -20), D(GREEN, 8, [[36, 38], [60, 52]]), D(RED, 7, [[56, 34], [40, 62]])]],
  ['Egg curry', 'eggs in spiced gravy', [B(15, 15, 70, '#c8511c'), P(28, 34, 22, 28, WHITE, '50%', -20), P(34, 43, 11, 11, YEL), P(51, 38, 22, 28, WHITE, '50%', 24), P(56, 47, 11, 11, YEL)]],
  ['Curd rice', 'yogurt rice', [B(17, 17, 66, '#fffdf6'), D('#5c2415', 4, [[36, 38], [52, 34], [60, 48], [42, 58]]), D(GREEN, 8, [[46, 46], [56, 60]]), D(RED, 6, [[34, 50]])]],
  ['Maggi', 'instant noodles', [B(15, 15, 70, '#eebb3c'), P(30, 36, 40, 4, '#fbe08c', '9px', 18), P(28, 46, 44, 4, '#fbe08c', '9px', -12), P(32, 56, 36, 4, '#fbe08c', '9px', 14), D(GREEN, 6, [[42, 40], [58, 52]])]],
  ['Puri sabzi', 'puffed bread, potatoes', [P(14, 18, 38, 36, '#e9ab45'), P(20, 22, 18, 10, '#f8d58a', '50%', -20), P(44, 13, 38, 36, '#e3a03a'), P(50, 17, 18, 10, '#f8d58a', '50%', -20), B(36, 44, 42, '#dfa126'), D('#fbe08c', 9, [[48, 56], [60, 60], [52, 68]])]],
  ['Lemon rice', 'tangy rice, peanuts', [P(18, 20, 64, 60, '#eccb35'), P(24, 22, 48, 40, '#f8e26a'), D('#b5652a', 8, [[34, 36], [56, 34], [48, 54]]), D(GREEN, 7, [[44, 30], [62, 50], [34, 56]])]],
  ['Gajar halwa', 'warm carrot pudding', [B(17, 17, 66, '#d9541e'), P(34, 34, 30, 24, '#ea7337'), D(WHITE, 7, [[38, 38], [54, 42], [46, 52]]), D(GREEN, 6, [[48, 36], [58, 54]])]]
].map((d) => ({ name: d[0], what: d[1], bits: d[2].flat() }));

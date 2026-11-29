import { CRLF, sgr } from '../helpers/esc.mjs';

const long = 'The quick brown fox jumps over the lazy dog and keeps running far away.';
const lines = [long, 'short', long.toUpperCase(), '', `${sgr(31)}${'red '.repeat(12)}${sgr(0)}`, 'tail'].join(CRLF);
const wide = ['中文字符和日本語の文字が混在する長い行です。', 'ab中cd文ef字gh符ij', '😀😀😀😀😀😀😀😀😀😀😀😀'].join(CRLF);

const resizes = (...dims) => dims.map(([c, r]) => ({ op: 'resize', args: [c, r] }));

export default [
  { name: 'reflow ascii 20 -> 10 -> 40 -> 20', options: { cols: 20, rows: 10, scrollback: 100 }, chunks: [lines], then: resizes([10, 10], [40, 10], [20, 10]) },
  { name: 'reflow wide chars', options: { cols: 20, rows: 10, scrollback: 100 }, chunks: [wide], then: resizes([10, 10], [7, 10], [40, 10], [20, 10], [11, 10]) },
  { name: 'reflow with scrollback limit', options: { cols: 20, rows: 5, scrollback: 4 }, chunks: [lines, CRLF, lines], then: resizes([10, 5], [40, 5], [20, 5]) },
  { name: 'reflow rows shrink and grow', options: { cols: 20, rows: 10, scrollback: 50 }, chunks: [lines, CRLF + 'prompt$ '], then: resizes([20, 4], [20, 12], [15, 3], [30, 10]) },
  { name: 'reflow cursor mid line', options: { cols: 20, rows: 6, scrollback: 50 }, chunks: [long + '\x1b[2;5H'], then: resizes([10, 6], [40, 6], [20, 6]) },
  { name: 'resize then write continues wrap', options: { cols: 20, rows: 6, scrollback: 50 }, chunks: ['a'.repeat(30)], then: [...resizes([12, 6]), { op: 'write', chunks: ['b'.repeat(15)] }, ...resizes([25, 6])] },
  { name: 'reflow scrollback 0', options: { cols: 20, rows: 4, scrollback: 0 }, chunks: [lines], then: resizes([10, 4], [40, 4]) },
  { name: 'resize to 1x1 and back', options: { cols: 20, rows: 5, scrollback: 20 }, chunks: [lines], then: resizes([1, 1], [2, 2], [20, 5]) },
];

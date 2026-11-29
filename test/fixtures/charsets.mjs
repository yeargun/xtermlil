import { ESC, CRLF } from '../helpers/esc.mjs';

const box = 'lqqqk' + CRLF + 'x   x' + CRLF + 'tqwqu' + CRLF + 'mqvqj' + CRLF + '`afgjklmnopqrstuvwxyz{|}~';

export default [
  { name: 'ESC ( 0 line drawing', options: { cols: 30, rows: 6 }, chunks: [`${ESC}(0`, box, `${ESC}(B`, ' ascii'] },
  { name: 'SO SI with G1 line drawing', options: { cols: 30, rows: 4 }, chunks: [`${ESC})0`, 'abc\x0eqqq\x0fdef', CRLF, '\x0elqk\x0f!'] },
  { name: 'G2 G3 single shifts and national sets', options: { cols: 30, rows: 4 }, chunks: [`${ESC}*0${ESC}+A`, `${ESC}Nq${ESC}O#x`, CRLF, `${ESC}(A#${ESC}(K{|}${ESC}(B#`] },
  { name: 'charset saved by DECSC', options: { cols: 20, rows: 3 }, chunks: [`${ESC}(0${ESC}7${ESC}(Bq${ESC}8q`] },
  { name: 'charset reset by RIS', options: { cols: 20, rows: 3 }, chunks: [`${ESC}(0qqq`], then: [{ op: 'reset' }, { op: 'write', chunks: ['qqq'] }] },
];

import { CSI, CRLF, cup, sgr } from '../helpers/esc.mjs';

const block = Array.from({ length: 6 }, (_, r) => `${r}abcdefghijklmnopqrs`).join(CRLF);
const s = (...parts) => [block, ...parts];

export default [
  { name: 'ICH insert chars', options: { cols: 20, rows: 6 }, chunks: s(`${cup(1, 3)}${CSI}3@`, `${cup(2, 19)}${CSI}5@`, `${cup(3, 1)}${CSI}@`, `${cup(4, 5)}${sgr(41)}${CSI}2@`) },
  { name: 'DCH delete chars', options: { cols: 20, rows: 6 }, chunks: s(`${cup(1, 3)}${CSI}3P`, `${cup(2, 18)}${CSI}9P`, `${cup(3, 1)}${CSI}P`, `${cup(4, 5)}${sgr(44)}${CSI}2P`) },
  { name: 'IL DL insert delete lines', options: { cols: 20, rows: 6 }, chunks: s(`${cup(2, 4)}${CSI}2L`, `${cup(5, 1)}${CSI}9L`, `${cup(1, 1)}${CSI}M`, `${cup(3, 1)}${sgr(42)}${CSI}2M`) },
  { name: 'ECH erase chars', options: { cols: 20, rows: 6 }, chunks: s(`${cup(1, 3)}${CSI}4X`, `${cup(2, 18)}${CSI}9X`, `${cup(3, 1)}${CSI}X`, `${cup(4, 2)}${sgr(45)}${CSI}3X`) },
  { name: 'EL 0 1 2', options: { cols: 20, rows: 6 }, chunks: s(`${cup(1, 5)}${CSI}K`, `${cup(2, 5)}${CSI}1K`, `${cup(3, 5)}${CSI}2K`, `${cup(4, 5)}${sgr(46)}${CSI}0K`, `${cup(5, 20)}${CSI}1K`) },
  { name: 'ED 0', options: { cols: 20, rows: 6 }, chunks: s(`${cup(3, 5)}${CSI}J`) },
  { name: 'ED 1', options: { cols: 20, rows: 6 }, chunks: s(`${cup(3, 5)}${CSI}1J`) },
  { name: 'ED 2 with bg', options: { cols: 20, rows: 6 }, chunks: s(`${sgr(43)}${cup(3, 5)}${CSI}2J`, 'after') },
  { name: 'ED 3 clears scrollback', options: { cols: 20, rows: 4, scrollback: 10 }, chunks: s(`${CSI}3J`, 'x') },
  { name: 'ED 2 with scrollOnEraseInDisplay', options: { cols: 20, rows: 4, scrollback: 10, scrollOnEraseInDisplay: true }, chunks: s(`${CSI}2J`, 'x') },
  { name: 'DECSED DECSEL selective erase', options: { cols: 20, rows: 6 }, chunks: s(`${cup(1, 1)}${CSI}1"qPROT${CSI}0"q${cup(1, 1)}${CSI}?2K${cup(2, 3)}${CSI}?J`) },
  {
    name: 'IRM insert mode',
    options: { cols: 20, rows: 4 },
    chunks: ['0123456789', `${cup(1, 3)}${CSI}4h`, 'INS', `${sgr(1)}B${sgr(0)}`, `${cup(2, 1)}abc${CSI}4l`, `${cup(1, 1)}over`],
  },
  {
    name: 'IRM pushes past right edge',
    options: { cols: 10, rows: 3 },
    chunks: ['abcdefghij', `${cup(1, 2)}${CSI}4h`, 'XYZ', `${CSI}4l`],
  },
  { name: 'REP repeat char', options: { cols: 20, rows: 3 }, chunks: [`a${CSI}5b`, `${CRLF}${sgr(31)}z${CSI}30b`] },
  { name: 'DECIC DECDC column ops', options: { cols: 20, rows: 6 }, chunks: s(`${CSI}2;4r${cup(3, 5)}${CSI}2'}`, `${cup(3, 2)}${CSI}3'~`) },
];

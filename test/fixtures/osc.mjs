import { OSC, BEL, ST } from '../helpers/esc.mjs';

export default [
  { name: 'OSC 0 and 2 with BEL and ST', options: { cols: 20, rows: 3 }, chunks: [`${OSC}0;first${BEL}a`, `${OSC}2;second${ST}b`, `${OSC}1;icon only${BEL}c`, `${OSC}0;${BEL}d`] },
  { name: 'OSC title split across chunks', options: { cols: 20, rows: 3 }, chunks: ['\x1b', ']', '0', ';', 'spl', 'it tit', 'le', '\x1b', '\\', 'x', `${OSC}2;bel split`, BEL], awaitEach: true },
  { name: 'OSC title with unicode and semicolons', options: { cols: 20, rows: 3 }, chunks: [`${OSC}0;a;b;c 中文 😀${BEL}`, `${OSC}2;é${ST}`] },
  { name: 'OSC unknown and aborted', options: { cols: 20, rows: 3 }, chunks: [`${OSC}777;notify;x${BEL}A`, `${OSC}0;abort\x18B`, `${OSC}0;can\x1aC`, `${OSC}8;;http://x${ST}link${OSC}8;;${ST}`] },
  { name: 'OSC very long title', options: { cols: 20, rows: 3 }, chunks: [`${OSC}2;${'t'.repeat(5000)}${BEL}ok`] },
  { name: 'BEL counts', options: { cols: 20, rows: 3 }, chunks: ['a\x07b\x07\x07', `${OSC}0;t${BEL}`] },
];

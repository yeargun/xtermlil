import { CSI, ESC, CRLF, cup } from '../helpers/esc.mjs';

const fill = rows => Array.from({ length: rows }, (_, r) => `row${r}`).join(CRLF);

export default [
  {
    name: 'DECSTBM with LF at bottom margin',
    options: { cols: 12, rows: 8, scrollback: 10 },
    chunks: [fill(8), `${CSI}3;6r`, `${cup(6, 1)}\nA\nB\nC`, `${CSI}r`, `${cup(8, 1)}\nfull`],
  },
  {
    name: 'IND and RI at margins',
    options: { cols: 12, rows: 8 },
    chunks: [fill(8), `${CSI}2;5r${cup(5, 1)}${ESC}D${ESC}Dind${cup(2, 1)}${ESC}M${ESC}Mri${cup(1, 1)}${ESC}Mtop${ESC}E nel`],
  },
  {
    name: 'SU and SD inside region and full screen',
    options: { cols: 12, rows: 8, scrollback: 10 },
    chunks: [fill(8), `${CSI}3;6r${CSI}2S`, `${CSI}1T`, `${CSI}r${CSI}3S${CSI}2T${CSI}99T`],
  },
  {
    name: 'origin mode positions relative to region',
    options: { cols: 12, rows: 8 },
    chunks: [fill(8), `${CSI}3;6r${CSI}?6h`, `${CSI}HO${CSI}99;1Hbottom${CSI}2;2HX`, `${CSI}?6l${CSI}HabsTop`],
  },
  {
    name: 'invalid and one-line regions ignored',
    options: { cols: 12, rows: 6 },
    chunks: [fill(6), `${CSI}5;3r${cup(6, 1)}\nA`, `${CSI}4;4r${cup(4, 1)}\nB`, `${CSI}0;99r${cup(6, 1)}\nC`],
  },
  {
    name: 'scroll region with scrollback and IL in region',
    options: { cols: 12, rows: 6, scrollback: 3 },
    chunks: [fill(12), `${CSI}2;5r${cup(3, 1)}${CSI}2L${cup(2, 1)}${CSI}M`, `${CSI}r`, CRLF.repeat(6) + 'end'],
  },
];

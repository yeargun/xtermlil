import { CSI, ESC, CRLF, cup, sgr } from '../helpers/esc.mjs';

const grid = Array.from({ length: 8 }, (_, r) => String(r).repeat(20)).join(CRLF);

export default [
  {
    name: 'CUU CUD CUF CUB with counts and clamps',
    options: { cols: 20, rows: 8 },
    chunks: [grid, `${cup(4, 10)}A${CSI}2AB${CSI}3BC${CSI}5CD${CSI}4DE${CSI}AF${CSI}0BG${CSI}99AH${CSI}99BI${CSI}99CJ${CSI}99DK`],
  },
  {
    name: 'CUP HVP CHA VPA HPA HPR VPR',
    options: { cols: 20, rows: 8 },
    chunks: [grid, `${CSI}HA${CSI}3;5HB${CSI}6;2fC${CSI}12GD${CSI}2dE${CSI}H${CSI}0;0HF${CSI}99;99HG${CSI}7\`H${CSI}2aI${CSI}2eJ${CSI};8HK${CSI}5;HL`],
  },
  {
    name: 'CNL CPL',
    options: { cols: 20, rows: 8 },
    chunks: [grid, `${cup(4, 10)}${CSI}2EA${CSI}ECnl${CSI}3FB${CSI}FD${CSI}9FE${CSI}9EF`],
  },
  {
    name: 'DECSC DECRC save attrs and position',
    options: { cols: 20, rows: 6 },
    chunks: [`${cup(2, 3)}${sgr(1, 31)}${ESC}7${cup(5, 10)}${sgr(0, 32)}green${ESC}8red-bold${sgr(0)}${ESC}8again`],
  },
  {
    name: 'CSI s u save restore',
    options: { cols: 20, rows: 6 },
    chunks: [`abc${CSI}s${cup(4, 4)}xyz${CSI}uSAVED${CSI}u${CSI}2Bdown`],
  },
  {
    name: 'restore without save, and save across wrap',
    options: { cols: 10, rows: 4 },
    chunks: [`${ESC}8home?`, '0123456789', `${ESC}7`, 'wrap', `${ESC}8X`],
  },
  {
    name: 'cursor moves split mid-sequence',
    options: { cols: 20, rows: 6 },
    chunks: ['hello', `${ESC}`, '[', '3', ';', '7', 'H', 'there', `${CSI}1`, '0G!'],
    awaitEach: true,
  },
  {
    name: 'BS CR LF VT FF and pending wrap',
    options: { cols: 10, rows: 5 },
    chunks: ['0123456789', '\bX', '\rY\n\x0b\x0cZ', `${cup(1, 10)}A`, 'B', '\b\b\bC'],
  },
  {
    name: 'DECSCUSR and cursor visibility as mode',
    options: { cols: 10, rows: 3 },
    chunks: [`${CSI}4 q${CSI}?25l`, 'hidden', `${CSI}?25h${CSI}0 q`],
  },
];

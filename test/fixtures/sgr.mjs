import { CRLF, sgr, CSI } from '../helpers/esc.mjs';

let c256 = '';
for (let i = 0; i < 256; i += 7) c256 += `${CSI}38;5;${i}m${String(i).padStart(3)}${CSI}48;5;${255 - i}m#${CSI}0m`;
let rgb = '';
for (let i = 0; i < 12; i++) rgb += `${CSI}38;2;${i * 20};${255 - i * 20};${i * 7}mT${CSI}48;2;${i};${i * 2};${i * 3}mB`;
let rgbColon = '';
for (let i = 0; i < 8; i++) rgbColon += `${CSI}38:2::${i * 30}:${i * 10}:${200 - i}m:${CSI}48:2:0:${i}:${i}:${i}mb${CSI}38:5:${i * 30}mp`;

export default [
  { name: 'SGR 256 colours', options: { cols: 80, rows: 10 }, chunks: [c256] },
  { name: 'SGR truecolor semicolon', options: { cols: 40, rows: 4 }, chunks: [rgb] },
  { name: 'SGR truecolor and 256 colon forms', options: { cols: 40, rows: 4 }, chunks: [rgbColon] },
  {
    name: 'SGR attributes and resets',
    options: { cols: 60, rows: 6 },
    chunks: [
      `${sgr(1, 3, 4, 5, 7, 8, 9, 53)}all${sgr(22)}b${sgr(23)}i${sgr(24)}u${sgr(25)}k${sgr(27)}v${sgr(28)}h${sgr(29)}s${sgr(55)}o`,
      CRLF + `${sgr(2)}dim${sgr(1)}both${sgr(22)}none${sgr(21)}dbl${sgr(24)}x`,
      CRLF + `${sgr(31, 42)}c${sgr(39)}d${sgr(49)}e${sgr(91, 102)}f${sgr()}g${sgr(6)}rapid${sgr(0)}`,
    ],
  },
  {
    name: 'underline styles and color 58',
    options: { cols: 60, rows: 4 },
    chunks: [
      `${CSI}4:0mn${CSI}4:1ms${CSI}4:2md${CSI}4:3mc${CSI}4:4mt${CSI}4:5mh${CSI}4:6m?${CSI}24m.`,
      `${CSI}4;58;5;196mr${CSI}58;2;10;20;30mg${CSI}58:2::1:2:3mh${CSI}58:5:42mj${CSI}59mk${CSI}0m`,
      CRLF + `${CSI}21m${CSI}58;2;1;2;3mx${CSI}4:3;58:5:9my${CSI}0mz`,
    ],
  },
  {
    name: 'SGR malformed and empty params',
    options: { cols: 40, rows: 4 },
    chunks: [`${CSI};1;;31mA${CSI}38;5mB${CSI}38;2;1mC${CSI}38;5;300mD${CSI}48;2;999;0;0mE${CSI}0;;mF${CSI}38;3;1;2;3mG${CSI}0m`],
  },
  {
    name: 'SGR persists through erase and newline',
    options: { cols: 20, rows: 4 },
    chunks: [`${sgr(44, 1)}x${CSI}K`, CRLF, `${CSI}2Xz`, `${sgr(7)}${CSI}1K`],
  },
  { name: 'drawBoldTextInBrightColors off', options: { cols: 20, rows: 2, drawBoldTextInBrightColors: false }, chunks: [`${sgr(1, 31)}bright?${sgr(0)}`] },
];

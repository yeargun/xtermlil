import { CRLF, sgr } from '../helpers/esc.mjs';

const R = '\x1b[0m';
const lsShort =
  `${R}${sgr('01', '34')}bin${R}  ${sgr('01', '34')}docs${R}  ${sgr('01', '32')}build.sh${R}  ` +
  `${sgr('01', '36')}latest${R}  ${sgr('01', '35')}logo.png${R}  ${sgr('01', '31')}pkg.tar.gz${R}  ` +
  `README.md  ${sgr('40', '33', '01')}tty0${R}  ${sgr('30', '42')}shared${R}  ${sgr('37', '41')}setuid${R}` + CRLF;

const lsLong = [
  'total 48',
  `drwxr-xr-x  5 dev staff  160 Nov 28 15:23 ${sgr('01', '34')}bin${R}`,
  `-rwxr-xr-x  1 dev staff 1204 Nov 28 15:20 ${sgr('01', '32')}build.sh${R}`,
  `lrwxr-xr-x  1 dev staff   12 Nov 28 15:21 ${sgr('01', '36')}latest${R} -> ${sgr('01', '34')}bin${R}`,
  `-rw-r--r--  1 dev staff 9912 Nov 27 09:02 ${sgr('01', '35')}logo.png${R}`,
  `-rw-r--r--  1 dev staff 3312 Nov 27 09:02 ${sgr('01', '31')}pkg.tar.gz${R}`,
  `-rw-r--r--  1 dev staff  700 Nov 26 18:44 README.md`,
  `prw-r--r--  1 dev staff    0 Nov 26 18:44 ${sgr('40', '33')}fifo${R}`,
  `drwxrwxrwt  2 dev staff   64 Nov 26 18:44 ${sgr('30', '42')}tmp${R}`,
].join(CRLF) + CRLF;

// All 16 foreground and background colours, normal and bold, like a colour test script.
let palette = '';
for (let i = 30; i <= 37; i++) palette += `${sgr(i)}fg${i}${R} ${sgr('1', i)}B${i}${R} ${sgr(i + 60)}hi${i + 60}${R} `;
palette += CRLF;
for (let i = 40; i <= 47; i++) palette += `${sgr(i)}bg${i}${R} ${sgr(i + 60)}hb${i + 60}${R} `;
palette += CRLF;

const prompt = `${sgr('01', '32')}dev@box${R}:${sgr('01', '34')}~/proj${R}$ `;

export default [
  { name: 'ls --color short', options: { cols: 80, rows: 24 }, chunks: [prompt + 'ls --color' + CRLF, lsShort, prompt] },
  { name: 'ls --color -l', options: { cols: 80, rows: 24 }, chunks: [prompt + 'ls -l' + CRLF, lsLong, prompt] },
  { name: 'ls --color narrow wraps', options: { cols: 30, rows: 10 }, chunks: [lsShort, lsLong, prompt] },
  { name: '16-colour palette bold', options: { cols: 80, rows: 10 }, chunks: [palette] },
  { name: 'ls --color convertEol', options: { cols: 60, rows: 12, convertEol: true }, chunks: [lsLong.replaceAll('\r\n', '\n')] },
  {
    name: 'ls output scrolls into scrollback',
    options: { cols: 50, rows: 6, scrollback: 20 },
    chunks: [lsLong, lsLong, lsLong, prompt],
    then: [{ op: 'scrollLines', args: [-3] }, { op: 'scrollToTop' }, { op: 'scrollToBottom' }, { op: 'scrollPages', args: [-1] }, { op: 'scrollToLine', args: [4] }],
  },
];

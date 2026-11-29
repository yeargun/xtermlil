import { CSI, ESC, CRLF, sgr, cup } from '../helpers/esc.mjs';

const R = sgr(0);
const shellBefore = 'dev@box:~$ echo before' + CRLF + 'before' + CRLF + 'dev@box:~$ vim notes.txt';

// vim-like: enter alt screen, set scroll region, draw tildes and a status line, edit, quit.
function vim(rows = 10, cols = 40) {
  let s = `${CSI}?1049h${CSI}22;0;0t${CSI}?1h${ESC}=${CSI}H${CSI}2J${CSI}1;${rows - 1}r${CSI}?25l`;
  s += cup(1, 1) + 'line one of the notes' + CRLF + 'second line' + CRLF + `${sgr(1)}third${R} line`;
  for (let r = 4; r < rows; r++) s += cup(r, 1) + `${sgr(34)}~${R}${CSI}K`;
  s += cup(rows, 1) + `${sgr(7)}"notes.txt" 3L, 40B${R}` + `${cup(rows, cols - 10)}1,1   All`;
  s += `${cup(1, 1)}${CSI}?25h`;
  return s;
}
const vimEdit = `${CSI}?25l${cup(2, 7)}${CSI}1@X${cup(10, 1)}${CSI}K${sgr(1)}-- INSERT --${R}${cup(2, 8)}${CSI}?25h`;
const vimQuit = `${cup(10, 1)}${CSI}K:wq${CRLF}${CSI}r${CSI}?1l${ESC}>${CSI}?1049l${CSI}23;0;0t`;

// htop-like: header bars, a table with inverse header and colored columns, redraws by CUP.
function htop(frame) {
  let s = `${CSI}?1049h${CSI}?25l${CSI}H${CSI}2J`;
  for (let c = 0; c < 4; c++) {
    const used = (frame * 7 + c * 13) % 20;
    s += cup(c + 1, 2) + `${sgr(36)}${c}${R}[${sgr(32)}${'|'.repeat(used)}${R}${' '.repeat(20 - used)}${(used * 5).toFixed(1).padStart(5)}%]`;
  }
  s += cup(6, 1) + `${sgr(30, 42)}  PID USER      PRI  NI  VIRT   RES S CPU%${CSI}K${R}`;
  for (let i = 0; i < 5; i++) {
    s += cup(7 + i, 1) + `${String(100 + i * 37).padStart(5)} ${sgr(i % 2 ? 31 : 0)}dev${R}       20   0 ${sgr(36)}${(i + 1) * 101}M${R}  ${i * 9}M ${'RS'[i % 2]}  ${(frame + i) % 10}.0`;
  }
  s += cup(12, 1) + `${sgr(30, 46)}F1${R}Help  ${sgr(30, 46)}F10${R}Quit${CSI}K`;
  return s;
}

// less-like: alt screen, page of lines, reverse-video prompt, scroll by RI/IND.
function less() {
  let s = `${CSI}?1049h${CSI}?1h${ESC}=${CSI}H${CSI}2J`;
  for (let i = 1; i <= 7; i++) s += `line ${i} of the file` + CRLF;
  s += `${sgr(7)}file.txt lines 1-7${R}`;
  return s;
}
const lessDown = `\r${CSI}K${ESC}D${cup(7, 1)}line 8 of the file${CRLF}${sgr(7)}:${R}`;
const lessUp = `${CSI}H${ESC}Mline 0 of the file${cup(8, 1)}${CSI}K:`;
const lessQuit = `\r${CSI}K${CSI}?1l${ESC}>${CSI}?1049l`;

export default [
  {
    name: 'vim session 1049',
    options: { cols: 40, rows: 10 },
    chunks: [shellBefore + CRLF, vim(), vimEdit],
    then: [{ op: 'write', chunks: [vimQuit, 'dev@box:~$ '] }],
  },
  {
    name: 'htop redraw frames',
    options: { cols: 50, rows: 12 },
    chunks: ['$ htop' + CRLF, htop(0)],
    then: [
      { op: 'write', chunks: [htop(1)] },
      { op: 'write', chunks: [htop(2).slice(0, 77), htop(2).slice(77)] },
      { op: 'write', chunks: [`${CSI}?1049l${CSI}?25h`, '$ '] },
    ],
  },
  {
    name: 'less with scroll',
    options: { cols: 30, rows: 8 },
    chunks: ['$ less file.txt' + CRLF, less()],
    then: [{ op: 'write', chunks: [lessDown] }, { op: 'write', chunks: [lessUp] }, { op: 'write', chunks: [lessQuit, '$ '] }],
  },
  {
    name: 'alt screens 47 and 1047 and 1048',
    options: { cols: 20, rows: 5 },
    chunks: ['normal text', `${CSI}?47h`, 'in alt 47', `${CSI}?47l`, '!', `${CSI}?1048h${cup(3, 3)}`, `${CSI}?1047h`, 'alt1047', `${CSI}?1047l`, `${CSI}?1048l`, 'R'],
  },
  {
    name: 'resize while alt active',
    options: { cols: 30, rows: 8, scrollback: 10 },
    chunks: ['a'.repeat(70) + CRLF + 'tail', vim(8, 30)],
    then: [{ op: 'resize', args: [20, 6] }, { op: 'write', chunks: [vimQuit] }, { op: 'resize', args: [30, 8] }],
  },
];

import { CSI, ESC, DCS, ST, OSC, BEL } from '../helpers/esc.mjs';

const modes = [
  '?1h', '?1l', '?9h', '?1000h', '?1002h', '?1003h', '?1006h', '?1015h', '?1016h', '?1005h', '?1003l', '?9l',
  '?1004h', '?2004h', '?2026h', '?9001h', '?45h', '?7l', '?6h', '4h', '?25l',
  '?1004l', '?2004l', '?2026l', '?9001l', '?45l', '?7h', '?6l', '4l', '?25h',
];

export default [
  { name: 'DSR and DA replies', options: { cols: 20, rows: 5 }, chunks: [`${CSI}5n`, `${CSI}3;7H${CSI}6n`, `${CSI}c`, `${CSI}0c`, `${CSI}>c`, `${CSI}?6n`, `${CSI}=c`] },
  { name: 'DECRQM replies', options: { cols: 20, rows: 3 }, chunks: [`${CSI}?1049$p`, `${CSI}?25$p`, `${CSI}4$p`, `${CSI}20$p`, `${CSI}?2004h${CSI}?2004$p`, `${CSI}?9999$p`] },
  { name: 'DECRQSS replies', options: { cols: 20, rows: 3 }, chunks: [`${CSI}1;31m${DCS}$qm${ST}`, `${CSI}2;3r${DCS}$qr${ST}`, `${CSI}4 q${DCS}$q q${ST}`, `${DCS}$q"q${ST}`, `${DCS}$qzz${ST}`] },
  { name: 'CPR in origin mode', options: { cols: 20, rows: 6 }, chunks: [`${CSI}2;5r${CSI}?6h${CSI}2;3H${CSI}6n${CSI}?6n`] },
  { name: 'window ops ignored by default', options: { cols: 20, rows: 3 }, chunks: [`${CSI}18t${CSI}14t${CSI}21t`, `${OSC}10;?${BEL}${OSC}11;?${BEL}${OSC}4;1;?${BEL}`] },
  { name: 'window ops allowed', options: { cols: 20, rows: 3, windowOptions: { getWinSizeChars: true, getWinSizePixels: true, getCellSizePixels: true, getWinTitle: true } }, chunks: [`${OSC}2;t${BEL}${CSI}18t${CSI}14t${CSI}16t${CSI}21t`] },
  {
    name: 'mode set/reset reflected in modes',
    options: { cols: 20, rows: 3 },
    chunks: [],
    then: modes.map(m => ({ op: 'write', chunks: [`${CSI}${m}`] })),
  },
  { name: 'keypad and cursor key modes', options: { cols: 20, rows: 3 }, chunks: [`${ESC}=`], then: [{ op: 'write', chunks: [`${ESC}>`] }, { op: 'write', chunks: [`${CSI}?66h`] }, { op: 'write', chunks: [`${CSI}?66l`] }] },
  {
    name: 'input() emits onData',
    options: { cols: 20, rows: 3 },
    chunks: ['x'],
    then: [
      { op: 'input', args: ['hello'] },
      { op: 'input', args: ['\x1b[A', false] },
      { op: 'input', args: ['中😀\r'] },
      { op: 'write', chunks: [`${CSI}?2004h`] },
      { op: 'input', args: ['pasted', true] },
      { op: 'write', chunks: [`${CSI}?1h`] },
      { op: 'input', args: ['\x1bOA'] },
    ],
  },
  { name: 'input disabled by disableStdin', options: { cols: 20, rows: 3, disableStdin: true }, chunks: [], then: [{ op: 'input', args: ['nope'] }] },
  { name: 'replies after reset', options: { cols: 20, rows: 3 }, chunks: [`${CSI}?1000h${CSI}?2004h`], then: [{ op: 'reset' }, { op: 'write', chunks: [`${CSI}6n${CSI}c`] }] },
];

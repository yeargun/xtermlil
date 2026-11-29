import { CRLF, sgr, CSI } from '../helpers/esc.mjs';

const lines = n => Array.from({ length: n }, (_, i) => `line ${i}`).join(CRLF);

export default [
  { name: 'reset clears state', options: { cols: 20, rows: 5, scrollback: 10 }, chunks: [`${sgr(1, 31)}${lines(12)}${CSI}?1049h alt${CSI}?2004h`], then: [{ op: 'reset' }, { op: 'write', chunks: ['after reset'] }] },
  { name: 'RIS via escape', options: { cols: 20, rows: 5, scrollback: 10 }, chunks: [`${sgr(44)}${lines(12)}${CSI}3;4r`, '\x1bc', 'post'] },
  { name: 'soft reset DECSTR', options: { cols: 20, rows: 5 }, chunks: [`${sgr(1)}${CSI}3;4r${CSI}?6h${CSI}4h${CSI}?25lA`, `${CSI}!pB`] },
  { name: 'clear keeps prompt line', options: { cols: 20, rows: 5, scrollback: 10 }, chunks: [lines(12) + CRLF + '$ prompt'], then: [{ op: 'clear' }, { op: 'write', chunks: [' typed'] }, { op: 'clear' }] },
  { name: 'clear in alt buffer', options: { cols: 20, rows: 5, scrollback: 10 }, chunks: [lines(8), `${CSI}?1049hALT`], then: [{ op: 'clear' }, { op: 'write', chunks: [`${CSI}?1049l`] }] },
  {
    name: 'markers after scroll',
    options: { cols: 20, rows: 5, scrollback: 6 },
    chunks: [lines(3)],
    then: [
      { op: 'marker', args: [0] },
      { op: 'marker', args: [-1] },
      { op: 'write', chunks: [CRLF + lines(4)] },
      { op: 'marker', args: [0] },
      { op: 'marker', args: [99] },
      { op: 'write', chunks: [CRLF + lines(6)] },
      { op: 'resize', args: [10, 5] },
      { op: 'write', chunks: [CRLF + lines(8)] },
      { op: 'clear' },
    ],
  },
  { name: 'markers cleared by reset', options: { cols: 20, rows: 5, scrollback: 6 }, chunks: [lines(3)], then: [{ op: 'marker', args: [0] }, { op: 'reset' }, { op: 'marker', args: [0] }] },
  { name: 'markers survive ED3 and reflow', options: { cols: 20, rows: 4, scrollback: 10 }, chunks: [lines(8)], then: [{ op: 'marker', args: [-2] }, { op: 'resize', args: [5, 4] }, { op: 'write', chunks: [`${CSI}3J`] }, { op: 'resize', args: [20, 4] }] },
  { name: 'scroll API', options: { cols: 20, rows: 5, scrollback: 20 }, chunks: [lines(20)], then: [{ op: 'scrollLines', args: [-5] }, { op: 'write', chunks: [CRLF + 'new'] }, { op: 'scrollPages', args: [-1] }, { op: 'scrollToLine', args: [0] }, { op: 'scrollLines', args: [100] }, { op: 'scrollToTop' }, { op: 'scrollToBottom' }] },
  { name: 'writeln and convertEol', options: { cols: 20, rows: 5, convertEol: true }, chunks: ['a\nb\r\nc'], then: [{ op: 'writeln', args: ['wl'] }, { op: 'write', chunks: ['\n\nend'] }] },
  { name: 'scrollback option zero and big rows', options: { cols: 10, rows: 30, scrollback: 0 }, chunks: [lines(40)] },
];

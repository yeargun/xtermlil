import { CSI, ESC, CRLF } from '../helpers/esc.mjs';

export default [
  { name: 'default tab stops', options: { cols: 40, rows: 3 }, chunks: ['a\tb\tc\td\te\tf', CRLF, '\t\t\t\t\t\t\tend\tX'] },
  { name: 'HTS and TBC', options: { cols: 40, rows: 5 }, chunks: [`${CSI}3g`, 'a\tb', CRLF, `${CSI}4G${ESC}H${CSI}11G${ESC}H\r`, 'x\ty\tz', CRLF, `${CSI}4G${CSI}0g\rq\tw\te`] },
  { name: 'CHT and CBT', options: { cols: 40, rows: 3 }, chunks: [`${CSI}2Ia${CSI}Ib${CSI}9Ic`, CRLF, `${CSI}35G${CSI}Zd${CSI}2Ze${CSI}99Zf`] },
  { name: 'tabs survive resize', options: { cols: 20, rows: 3 }, chunks: [`${CSI}3G${ESC}H\r`], then: [{ op: 'resize', args: [40, 3] }, { op: 'write', chunks: ['\ta\tb\tc\td'] }] },
  { name: 'tabStopWidth option', options: { cols: 40, rows: 2, tabStopWidth: 4 }, chunks: ['a\tb\tc\td'] },
];

import { CSI, OSC, DCS, ESC, ST, BEL } from '../helpers/esc.mjs';

const j = v => JSON.stringify(v);

function syncHooks(term, log) {
  const p = term.parser;
  p.registerCsiHandler({ final: 'm' }, params => { log.push(`csi m ${j(params)}`); return false; });
  p.registerCsiHandler({ prefix: '?', final: 'h' }, params => { log.push(`csi ?h ${j(params)}`); return params[0] === 12345; });
  p.registerCsiHandler({ intermediates: '$', final: 'x' }, params => { log.push(`csi $x ${j(params)}`); return true; });
  // Two handlers on one id: the last registered runs first; returning false falls through.
  p.registerCsiHandler({ final: 'y' }, () => { log.push('csi y first-registered'); return true; });
  p.registerCsiHandler({ final: 'y' }, params => { log.push(`csi y second ${j(params)}`); return params[0] === 2; });
  p.registerOscHandler(1337, data => { log.push(`osc 1337 ${j(data)}`); return true; });
  p.registerOscHandler(0, data => { log.push(`osc 0 ${j(data)}`); return false; });
  p.registerEscHandler({ intermediates: '#', final: '9' }, () => { log.push('esc #9'); return true; });
  p.registerEscHandler({ final: '7' }, () => { log.push('esc 7'); return false; });
  p.registerDcsHandler({ intermediates: '+', final: 'q' }, (data, params) => { log.push(`dcs +q ${j(data)} ${j(params)}`); return true; });
  p.registerDcsHandler({ intermediates: '$', final: 'q' }, (data, params) => { log.push(`dcs $q ${j(data)} ${j(params)}`); return false; });
}

function asyncHooks(term, log) {
  const p = term.parser;
  const later = (ms, tag, result) => new Promise(res => setTimeout(() => { log.push(tag); res(result); }, ms));
  p.registerCsiHandler({ final: 'z' }, params => { log.push(`csi z start ${j(params)}`); return later(5, `csi z resolved ${j(params)}`, true); });
  p.registerOscHandler(7000, data => { log.push(`osc 7000 start ${j(data)}`); return later(3, 'osc 7000 resolved', true); });
  // Async handler that resolves false: the default handler must still run afterwards.
  p.registerCsiHandler({ final: 'H' }, params => { log.push(`csi H start ${j(params)}`); return later(2, 'csi H resolved false', false); });
  p.registerDcsHandler({ final: 'p' }, data => { log.push(`dcs p start ${j(data)}`); return later(2, 'dcs p resolved', true); });
  // No onWriteParsed log: upstream fires it when its 12 ms time slice yields, which is timing-dependent.
}

export default [
  {
    name: 'parser hooks sync',
    options: { cols: 30, rows: 5 },
    setup: syncHooks,
    chunks: [
      `${CSI}1;31mA${CSI}38:2::1:2:3mB${CSI}0m`,
      `${CSI}?12345hC${CSI}?2004hD${CSI}1;2$xE`,
      `${CSI}1yF${CSI}2yG`,
      `${OSC}1337;File=x${BEL}H${OSC}0;title${ST}I`,
      `${ESC}#9J${ESC}7K${ESC}8`,
      `${DCS}1;2+q544e${ST}L${DCS}$qm${ST}M`,
    ],
  },
  {
    name: 'parser hooks disposed',
    options: { cols: 30, rows: 5 },
    setup: (term, log) => { syncHooks(term, log); },
    chunks: [`${CSI}1;2$xA`],
    then: [
      { op: 'fn', label: 'dispose $x', fn: (term, log) => {
        const d = term.parser.registerCsiHandler({ intermediates: '$', final: 'x' }, () => { log.push('extra $x'); return true; });
        d.dispose();
        const e = term.parser.registerOscHandler(1337, () => { log.push('extra 1337'); return true; });
        e.dispose();
      } },
      { op: 'write', chunks: [`${CSI}3$xB${OSC}1337;y${BEL}C`] },
    ],
  },
  {
    name: 'parser hooks async ordering',
    options: { cols: 30, rows: 5 },
    setup: asyncHooks,
    chunks: ['a', `${CSI}5zb`, 'c', `${OSC}7000;payload${BEL}d`, `${CSI}2;3He`, `${DCS}pdata${ST}f`, 'g'],
  },
  {
    name: 'parser hooks async within one write',
    options: { cols: 30, rows: 5 },
    setup: asyncHooks,
    chunks: [`x${CSI}1zy${CSI}2zz${OSC}7000;q${BEL}w${CSI}3;3Hv`],
    then: [{ op: 'write', chunks: ['after'] }],
  },
  {
    name: 'parser hooks async awaited writes',
    options: { cols: 30, rows: 5 },
    setup: asyncHooks,
    awaitEach: true,
    chunks: ['a', `${CSI}5zb`, `${CSI}`, '7', 'z', 'c'],
  },
];

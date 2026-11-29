// API shape parity: every public (non-underscore) own/prototype property of upstream objects
// exists on ours with the same typeof. Plus harness self-checks (diff paths, missing build).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadImpls } from './helpers/impl.mjs';
import { _firstDiff, _fmtPath, compareFixture } from './helpers/compare.mjs';

function publicNames(obj) {
  const names = new Set();
  for (let o = obj; o && o !== Object.prototype; o = Object.getPrototypeOf(o)) {
    for (const n of Object.getOwnPropertyNames(o)) if (n !== 'constructor' && !n.startsWith('_')) names.add(n);
  }
  return [...names].sort();
}

function typeOf(obj, name) {
  try { return typeof obj[name]; } catch (e) { return `<throws ${e.message}>`; }
}

async function objects(Terminal) {
  const term = new Terminal({ cols: 20, rows: 5, allowProposedApi: true });
  await new Promise(r => term.write('\x1b[1;31mab中', r));
  const line = term.buffer.active.getLine(0);
  const marker = term.registerMarker(0);
  const disposable = term.onData(() => {});
  return {
    term,
    objs: {
      Terminal: term,
      buffer: term.buffer,
      'buffer.active': term.buffer.active,
      'buffer.normal': term.buffer.normal,
      'buffer.alternate': term.buffer.alternate,
      line,
      cell: line.getCell(0),
      nullCell: term.buffer.active.getNullCell(),
      parser: term.parser,
      unicode: term.unicode,
      modes: term.modes,
      marker,
      disposable,
    },
    optionKeys: Object.keys(term.options).sort(),
  };
}

test('API shape parity', async () => {
  const { Upstream, Ours } = await loadImpls();
  const up = await objects(Upstream);
  const ours = await objects(Ours);
  const problems = [];
  for (const [label, uo] of Object.entries(up.objs)) {
    const oo = ours.objs[label];
    if (oo === undefined || oo === null) { problems.push(`${label}: missing (${oo})`); continue; }
    for (const name of publicNames(uo)) {
      const ut = typeOf(uo, name);
      const ot = name in oo ? typeOf(oo, name) : 'absent';
      if (ut !== ot) problems.push(`${label}.${name}: upstream ${ut}, ours ${ot}`);
    }
  }
  for (const k of up.optionKeys) if (!ours.optionKeys.includes(k)) problems.push(`options.${k}: absent`);
  if (typeOf(Ours.prototype, 'constructor') !== 'function') problems.push('Terminal is not a class');
  up.term.dispose();
  ours.term.dispose();
  assert.deepEqual(problems, [], `API differences:\n  ${problems.join('\n  ')}`);
});

test('unicode versions and wcwidth parity', async () => {
  const { Upstream, Ours } = await loadImpls();
  const a = new Upstream({ allowProposedApi: true });
  const b = new Ours({ allowProposedApi: true });
  assert.deepEqual([...b.unicode.versions], [...a.unicode.versions]);
  assert.equal(b.unicode.activeVersion, a.unicode.activeVersion);
  a.dispose(); b.dispose();
});

test('harness: diff path is readable', () => {
  const snap = () => ({ active: { lines: [{ cells: [{ fg: 1 }, { fg: 2 }] }, { cells: [{ fg: 3 }] }] } });
  const x = snap(); const y = snap();
  y.active.lines[1].cells[0].fg = 9;
  const d = _firstDiff(x, y);
  assert.equal(_fmtPath(d.segs), 'active line 1 col 0 fg');
  assert.equal(d.a, 3); assert.equal(d.b, 9);
  y.active.lines.push({});
  y.active.lines[1].cells[0].fg = 3;
  assert.equal(_fmtPath(_firstDiff(x, y).segs), 'active count');
});

test('harness: a real difference is reported', async () => {
  // Same fixture, different input on "ours" via a setup that only differs per class is not possible,
  // so compare two different fixtures' snapshots directly.
  const a = await compareFixture({ name: 'a', options: { cols: 10, rows: 2 }, chunks: ['abc'] });
  const b = await compareFixture({ name: 'b', options: { cols: 10, rows: 2 }, chunks: ['\x1b[32mabd'] });
  const d = _firstDiff(a.upstream.steps[0].snap, b.upstream.steps[0].snap);
  assert.ok(d, 'expected a difference');
  assert.match(_fmtPath(d.segs), /^active line 0 text$/);
});

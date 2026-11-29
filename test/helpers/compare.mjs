// Differential runner: drives the original @xterm/headless and our port with the same fixture
// through the public headless API only, snapshots state after every step, and reports the
// first difference with a readable path such as `after write: normal line 3 col 5 fg`.
//
// Fixture shape:
//   {
//     name: string,
//     options?: ITerminalOptions,          // allowProposedApi defaults to true
//     chunks?: (string | Uint8Array)[],    // written back to back, then awaited (like a pty stream)
//     awaitEach?: boolean,                 // await every write callback before the next write
//     setup?: (term, log) => void,         // e.g. register parser hooks; push entries to log
//     then?: Action[],                     // a snapshot is compared after each action
//     cells?: boolean,                     // false skips per-cell snapshots (huge buffers)
//     timing?: boolean,                    // print how long the writes took per implementation
//   }
//   Action:
//     { op: 'write', chunks: [...] , awaitEach?: boolean }
//     { op: 'marker', args: [cursorYOffset] }     // registerMarker, its line is tracked after
//     { op: 'writeln', args: [data] }             // awaited like write
//     { op: 'fn', fn: (term, log) => ... }        // arbitrary public-API calls (dispose a hook, ...)
//     { op: 'wait', ms }                          // let timers run (async handlers)
//     { op: '<any Terminal method>', args: [...] } // resize, clear, reset, scrollLines, input, ...

import { loadImpls } from './impl.mjs';

const CELL_FIELDS = [
  ['chars', 'getChars'],
  ['width', 'getWidth'],
  ['code', 'getCode'],
  ['fg', 'getFgColor'],
  ['fgMode', 'getFgColorMode'],
  ['bg', 'getBgColor'],
  ['bgMode', 'getBgColorMode'],
  ['fgRGB', 'isFgRGB'],
  ['bgRGB', 'isBgRGB'],
  ['fgPalette', 'isFgPalette'],
  ['bgPalette', 'isBgPalette'],
  ['fgDefault', 'isFgDefault'],
  ['bgDefault', 'isBgDefault'],
  ['bold', 'isBold'],
  ['italic', 'isItalic'],
  ['dim', 'isDim'],
  ['underline', 'isUnderline'],
  ['blink', 'isBlink'],
  ['inverse', 'isInverse'],
  ['invisible', 'isInvisible'],
  ['strikethrough', 'isStrikethrough'],
  ['overline', 'isOverline'],
  ['attrDefault', 'isAttributeDefault'],
  ['underlineStyle', 'getUnderlineStyle'],
  ['underlineColor', 'getUnderlineColor'],
  ['underlineColorMode', 'getUnderlineColorMode'],
  ['underlineColorRGB', 'isUnderlineColorRGB'],
  ['underlineColorPalette', 'isUnderlineColorPalette'],
  ['underlineColorDefault', 'isUnderlineColorDefault'],
];

const MODE_KEYS = [
  'applicationCursorKeysMode', 'applicationKeypadMode', 'bracketedPasteMode', 'insertMode',
  'mouseTrackingMode', 'originMode', 'reverseWraparoundMode', 'sendFocusMode', 'showCursor',
  'synchronizedOutputMode', 'win32InputMode', 'wraparoundMode',
];

function call(obj, method) {
  const fn = obj[method];
  if (typeof fn !== 'function') return `<missing ${method}>`;
  try { return fn.call(obj); } catch (e) { return `<threw ${e?.message ?? e}>`; }
}

function snapshotBuffer(buf, cols, withCells) {
  const out = {
    type: buf.type,
    cursorX: buf.cursorX,
    cursorY: buf.cursorY,
    baseY: buf.baseY,
    viewportY: buf.viewportY,
    length: buf.length,
    lines: [],
  };
  let cell;
  for (let y = 0; y < buf.length; y++) {
    const line = buf.getLine(y);
    if (!line) { out.lines.push(null); continue; }
    const l = {
      text: line.translateToString(false),
      trimmed: line.translateToString(true),
      slice: line.translateToString(true, 2, Math.min(cols, 9)),
      isWrapped: line.isWrapped,
      length: line.length,
    };
    if (withCells) {
      l.cells = [];
      for (let x = 0; x < line.length; x++) {
        cell = line.getCell(x, cell);
        if (!cell) { l.cells.push(null); continue; }
        const c = {};
        for (const [k, m] of CELL_FIELDS) c[k] = call(cell, m);
        l.cells.push(c);
      }
      l.cellPastEnd = line.getCell(line.length) === undefined ? 'undefined' : 'cell';
    }
    out.lines.push(l);
  }
  out.lineOutOfRange = buf.getLine(buf.length) === undefined ? 'undefined' : 'line';
  return out;
}

function snapshot(term, rec, withCells) {
  const active = term.buffer.active;
  const s = {
    cols: term.cols,
    rows: term.rows,
    activeType: active.type,
    modes: {},
    events: {
      data: rec.data.slice(),
      binary: rec.binary.slice(),
      title: rec.title.slice(),
      bell: rec.bell,
      lineFeed: rec.lineFeed,
      cursorMove: rec.cursorMove,
      scroll: rec.scroll.slice(),
      resize: rec.resize.slice(),
      bufferChange: rec.bufferChange.slice(),
    },
    markers: term.markers.map(m => ({ line: m.line, isDisposed: m.isDisposed })),
    registeredMarkers: rec.markers.map(m => ({ line: m.line, isDisposed: m.isDisposed })),
    log: rec.log.slice(),
    active: snapshotBuffer(active, term.cols, withCells),
  };
  for (const k of MODE_KEYS) s.modes[k] = term.modes[k];
  if (active.type === 'alternate') s.normal = snapshotBuffer(term.buffer.normal, term.cols, withCells);
  return s;
}

function copyData(d) {
  return d instanceof Uint8Array ? d.slice() : d;
}

function writeOne(term, data, rec, tag) {
  // The cursor at callback time pins down how far parsing got (async hooks must pause it).
  return new Promise(res => term.write(copyData(data), () => {
    const b = term.buffer.active;
    rec.log.push(`write-cb ${tag} at ${b.cursorX},${b.cursorY}`);
    res();
  }));
}

async function writeChunks(term, chunks, awaitEach, rec, prefix) {
  if (awaitEach) {
    for (let i = 0; i < chunks.length; i++) await writeOne(term, chunks[i], rec, `${prefix}${i}`);
  } else {
    const ps = [];
    for (let i = 0; i < chunks.length; i++) ps.push(writeOne(term, chunks[i], rec, `${prefix}${i}`));
    await Promise.all(ps);
  }
}

function describeAction(a) {
  if (a.op === 'write') return `write#${a.label ?? ''}(${a.chunks.length} chunks)`;
  if (a.op === 'wait') return `wait(${a.ms})`;
  if (a.op === 'fn') return `fn ${a.label ?? ''}`.trim();
  const args = (a.args ?? []).map(v => JSON.stringify(v)).join(', ');
  return `${a.op}(${args})`;
}

// Runs the whole fixture on one implementation; returns [{ step, snap | error }], timing.
async function runOn(Terminal, fixture) {
  const options = { allowProposedApi: true, logLevel: 'off', ...(fixture.options ?? {}) };
  const withCells = fixture.cells !== false;
  const rec = {
    data: [], binary: [], title: [], bell: 0, lineFeed: 0, cursorMove: 0,
    scroll: [], resize: [], bufferChange: [], markers: [], log: [],
  };
  const steps = [];
  let term;
  let writeMs = 0;
  const record = (step, fn) => {
    try { steps.push({ step, snap: fn() }); } catch (e) { steps.push({ step, error: e }); }
  };
  try {
    term = new Terminal(options);
    term.onData(d => rec.data.push(d));
    term.onBinary(d => rec.binary.push(d));
    term.onTitleChange(t => rec.title.push(t));
    term.onBell(() => rec.bell++);
    term.onLineFeed(() => rec.lineFeed++);
    term.onCursorMove(() => rec.cursorMove++);
    term.onScroll(y => rec.scroll.push(y));
    term.onResize(e => rec.resize.push(`${e.cols}x${e.rows}`));
    term.buffer.onBufferChange(b => rec.bufferChange.push(b.type));
    if (fixture.setup) fixture.setup(term, rec.log);
  } catch (e) {
    steps.push({ step: 'construct', error: e });
    return { steps, writeMs };
  }
  try {
    const t0 = performance.now();
    await writeChunks(term, fixture.chunks ?? [], fixture.awaitEach, rec, '');
    writeMs += performance.now() - t0;
    record('initial write', () => snapshot(term, rec, withCells));
    for (const [i, a] of (fixture.then ?? []).entries()) {
      const label = `step ${i + 1} ${describeAction(a)}`;
      try {
        if (a.op === 'write') {
          const t1 = performance.now();
          await writeChunks(term, a.chunks, a.awaitEach, rec, `s${i + 1}.`);
          writeMs += performance.now() - t1;
        } else if (a.op === 'writeln') {
          await new Promise(res => term.writeln(copyData(a.args[0]), () => { rec.log.push(`writeln-cb s${i + 1}`); res(); }));
        } else if (a.op === 'fn') {
          await a.fn(term, rec.log);
        } else if (a.op === 'wait') {
          await new Promise(r => setTimeout(r, a.ms ?? 0));
        } else if (a.op === 'marker') {
          const m = term.registerMarker(...(a.args ?? []));
          rec.markers.push(m ?? { line: 'undefined', isDisposed: 'undefined' });
        } else {
          if (typeof term[a.op] !== 'function') throw new Error(`Terminal.${a.op} is not a function`);
          term[a.op](...(a.args ?? []));
        }
      } catch (e) {
        steps.push({ step: label, error: e });
        continue;
      }
      record(label, () => snapshot(term, rec, withCells));
    }
  } catch (e) {
    steps.push({ step: 'run', error: e });
  } finally {
    try { term?.dispose(); } catch { /* compared elsewhere */ }
  }
  return { steps, writeMs };
}

function fmtPath(segs) {
  let s = '';
  for (const seg of segs) {
    if (seg.kind === 'line') s += ` line ${seg.i}`;
    else if (seg.kind === 'col') s += ` col ${seg.i}`;
    else if (seg.kind === 'idx') s += `[${seg.i}]`;
    else if (seg.k === 'lines' || seg.k === 'cells') continue;
    else s += (s ? ' ' : '') + seg.k;
  }
  return s.trim();
}

function firstDiff(a, b, segs = []) {
  if (Object.is(a, b)) return null;
  const ta = a === null ? 'null' : Array.isArray(a) ? 'array' : typeof a;
  const tb = b === null ? 'null' : Array.isArray(b) ? 'array' : typeof b;
  if (ta !== tb) return { segs, a, b };
  if (ta === 'array') {
    const parent = segs[segs.length - 1]?.k;
    const kind = parent === 'lines' ? 'line' : parent === 'cells' ? 'col' : 'idx';
    const n = Math.min(a.length, b.length);
    for (let i = 0; i < n; i++) {
      const d = firstDiff(a[i], b[i], [...segs, { kind, i }]);
      if (d) return d;
    }
    if (a.length !== b.length) return { segs: [...segs, { k: 'count' }], a: a.length, b: b.length };
    return null;
  }
  if (ta === 'object') {
    for (const k of Object.keys(a)) {
      const d = firstDiff(a[k], b[k], [...segs, { k }]);
      if (d) return d;
    }
    for (const k of Object.keys(b)) if (!(k in a)) return { segs: [...segs, { k }], a: undefined, b: b[k] };
    return null;
  }
  return { segs, a, b };
}

function lineContext(snap, segs) {
  // segs like [{k:'active'},{k:'lines'},{kind:'line',i}] -> both line texts help a lot.
  const bufKey = segs[0]?.k;
  const lineSeg = segs.find(s => s.kind === 'line');
  if (!lineSeg || !snap?.[bufKey]?.lines) return null;
  return snap[bufKey].lines[lineSeg.i]?.text ?? null;
}

function show(v) {
  const s = JSON.stringify(v);
  return s === undefined ? String(v) : s.length > 400 ? s.slice(0, 400) + '…' : s;
}

export async function compareFixture(fixture, { log = () => {} } = {}) {
  const { Upstream, Ours, mode } = await loadImpls();
  const up = await runOn(Upstream, fixture);
  const ours = await runOn(Ours, fixture);
  if (fixture.timing) {
    log(`${fixture.name}: upstream writes ${up.writeMs.toFixed(1)} ms, ours (${mode}) ${ours.writeMs.toFixed(1)} ms`);
  }
  const upErr = up.steps.find(s => s.error);
  if (upErr) {
    throw new Error(`${fixture.name}: fixture broke on upstream at ${upErr.step}: ${upErr.error?.stack ?? upErr.error}`);
  }
  for (let i = 0; i < up.steps.length; i++) {
    const u = up.steps[i];
    const o = ours.steps[i];
    if (!o) throw new Error(`${fixture.name}: ours stopped before "${u.step}"`);
    if (o.error) {
      const err = new Error(`${fixture.name}: ours threw at "${o.step}": ${o.error?.message ?? o.error}`);
      err.cause = o.error;
      throw err;
    }
    const d = firstDiff(u.snap, o.snap);
    if (d) {
      const path = fmtPath(d.segs);
      let msg = `${fixture.name}: first difference after "${u.step}" at ${path}\n` +
        `  upstream: ${show(d.a)}\n  ours:     ${show(d.b)}`;
      const ul = lineContext(u.snap, d.segs);
      const ol = lineContext(o.snap, d.segs);
      if (ul !== null || ol !== null) msg += `\n  upstream line: ${show(ul)}\n  ours line:     ${show(ol)}`;
      const err = new Error(msg);
      err.diff = { step: u.step, path, upstream: d.a, ours: d.b };
      throw err;
    }
  }
  return { upstream: up, ours };
}

// Exposed for helpers/tests that want a single snapshot.
export { snapshot as _snapshot, firstDiff as _firstDiff, fmtPath as _fmtPath };

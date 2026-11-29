import { rng, sgr, CRLF, CSI } from '../helpers/esc.mjs';

// ~2 MB of deterministic, log-like output: SGR colours, CJK, emoji, wraps, some cursor moves.
function build(size) {
  const r = rng(42);
  const words = ['error', 'warning', 'info', 'build', 'compile', 'link', '中文', '😀', 'résumé', 'path/to/file.ts', '0x1f2e', 'ok'];
  const parts = [];
  let n = 0;
  let line = 0;
  while (n < size) {
    let s = `${sgr(90)}[${String(line++).padStart(6, '0')}]${sgr(0)} `;
    const count = 3 + Math.floor(r() * 25);
    for (let i = 0; i < count; i++) {
      const w = words[Math.floor(r() * words.length)];
      const c = r();
      if (c < 0.2) s += `${sgr(1, 31 + Math.floor(r() * 7))}${w}${sgr(0)} `;
      else if (c < 0.3) s += `${CSI}38;5;${Math.floor(r() * 256)}m${w}${CSI}39m `;
      else if (c < 0.35) s += `${CSI}38;2;${Math.floor(r() * 256)};${Math.floor(r() * 256)};9m${w}${sgr(0)} `;
      else s += w + ' ';
    }
    if (r() < 0.02) s += `\r${CSI}K${sgr(32)}progress ${Math.floor(r() * 100)}%${sgr(0)}`;
    s += CRLF;
    parts.push(s);
    n += s.length;
  }
  return parts.join('');
}

const data = build(2 * 1024 * 1024);
const CHUNK = 16384;
const chunks = [];
for (let i = 0; i < data.length; i += CHUNK) chunks.push(data.slice(i, i + CHUNK));

export default [
  { name: 'stress 2MB log output', options: { cols: 120, rows: 40, scrollback: 1000 }, chunks, timing: true },
  { name: 'stress 2MB single write', options: { cols: 80, rows: 24, scrollback: 500 }, chunks: [data], timing: true },
];

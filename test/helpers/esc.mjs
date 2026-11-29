// Small escape-sequence helpers shared by the fixtures.
export const ESC = '\x1b';
export const CSI = '\x1b[';
export const OSC = '\x1b]';
export const DCS = '\x1bP';
export const ST = '\x1b\\';
export const BEL = '\x07';
export const CRLF = '\r\n';
export const sgr = (...p) => `${CSI}${p.join(';')}m`;
export const cup = (row, col) => `${CSI}${row};${col}H`;
// Deterministic PRNG so big generated fixtures are identical for both sides and across runs.
export function rng(seed = 1) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

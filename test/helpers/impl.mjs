// Loads the two Terminal classes the differential tests compare.
//
//   Upstream: the original @xterm/headless (devDependency), always the reference.
//   Ours:     ../../dist/xterm-headless.js (the LilScript port's build output, ESM, exports Terminal).
//
// XTERM_IMPL=upstream makes "ours" the original too, to validate the harness itself.
// XTERM_IMPL=<path> points "ours" at another ESM build (absolute, or relative to the repo root).
// A missing build is a hard failure with a clear message, never a silent skip.

import { existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { resolve, dirname } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
export const repoRoot = resolve(here, '..', '..');
const upstreamPath = resolve(repoRoot, 'node_modules/@xterm/headless/lib-headless/xterm-headless.mjs');
const defaultOursPath = resolve(repoRoot, 'dist/xterm-headless.js');

const mode = process.env.XTERM_IMPL || 'dist';

async function load(path, label) {
  if (!existsSync(path)) {
    throw new Error(
      `[xterm diff] ${label} build not found at ${path}.\n` +
      `  Build the port first (it must emit dist/xterm-headless.js exporting Terminal),\n` +
      `  or run XTERM_IMPL=upstream node --test test/ to validate the harness against the original only.`
    );
  }
  const mod = await import(pathToFileURL(path).href);
  const Terminal = mod.Terminal ?? mod.default?.Terminal;
  if (typeof Terminal !== 'function') {
    throw new Error(`[xterm diff] ${path} does not export a Terminal class (exports: ${Object.keys(mod).join(', ')})`);
  }
  return Terminal;
}

let cached;
export async function loadImpls() {
  if (cached) return cached;
  const Upstream = await load(upstreamPath, '@xterm/headless');
  let oursPath;
  if (mode === 'upstream') oursPath = upstreamPath;
  else if (mode === 'dist') oursPath = defaultOursPath;
  else oursPath = resolve(repoRoot, mode);
  const Ours = await load(oursPath, mode === 'upstream' ? '@xterm/headless (as ours)' : 'port');
  cached = { Upstream, Ours, mode, oursPath };
  return cached;
}

// Differential suite: every fixture in test/fixtures/*.mjs runs through upstream @xterm/headless
// and through our port (XTERM_IMPL=upstream: both upstream), and must match snapshot for snapshot.
import { test } from 'node:test';
import { readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join, dirname } from 'node:path';
import { compareFixture } from './helpers/compare.mjs';

const dir = join(dirname(fileURLToPath(import.meta.url)), 'fixtures');
// parser-hooks.mjs runs from parser-hooks.test.mjs.
const files = readdirSync(dir).filter(f => f.endsWith('.mjs') && f !== 'parser-hooks.mjs').sort();

for (const file of files) {
  const fixtures = (await import(pathToFileURL(join(dir, file)).href)).default;
  const names = new Set();
  for (const fx of fixtures) {
    if (names.has(fx.name)) throw new Error(`duplicate fixture name in ${file}: ${fx.name}`);
    names.add(fx.name);
    test(`${file.replace(/\.mjs$/, '')}: ${fx.name}`, async t => {
      await compareFixture(fx, { log: msg => t.diagnostic(msg) });
    });
  }
}

// Parser hooks registered from JS (CSI/OSC/ESC/DCS, sync and async): the hook call log,
// write-callback order and resulting buffer must match upstream.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compareFixture } from './helpers/compare.mjs';
import fixtures from './fixtures/parser-hooks.mjs';

for (const fx of fixtures) {
  test(`parser hooks: ${fx.name}`, async () => {
    const { upstream } = await compareFixture(fx);
    // Guard against a vacuous pass: upstream must actually have called the hooks.
    const last = upstream.steps.at(-1).snap;
    assert.ok(last.log.some(l => !l.startsWith('write-cb')), 'no hook ran on upstream');
  });
}

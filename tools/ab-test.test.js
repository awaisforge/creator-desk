import test from 'node:test';
import assert from 'node:assert/strict';
import { compare } from './ab-test.js';

test('matches a z-test worked out by hand', () => {
  // z = 0.008 / sqrt(0.044 * 0.956 * 0.0002) = 2.758, two-sided p = 0.0058
  assert.ok(Math.abs(compare(400, 10_000, 480, 10_000).chance - 0.0058) < 0.0001);
});

test('sees no difference between equal results', () => {
  assert.ok(Math.abs(compare(40, 1000, 40, 1000).chance - 1) < 1e-6);
  assert.equal(compare(0, 10, 0, 10).chance, 1);
});

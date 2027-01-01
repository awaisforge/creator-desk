import test from 'node:test';
import assert from 'node:assert/strict';
import { progress } from './partner-program.js';

test('needs subscribers and one of the two view goals', () => {
  assert.ok(progress(1000, 4000, 0).ready);
  assert.ok(progress(1000, 0, 10_000_000).ready);
  assert.ok(!progress(999, 4000, 10_000_000).ready);
  assert.ok(!progress(5000, 3999, 9_999_999).ready);
});

test('does not go above 100%', () => {
  assert.equal(progress(5000, 0, 0).subscribers, 1);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { earnings, viewsFor } from './earnings.js';

test('works out money and views', () => {
  assert.equal(earnings(50_000, 2.5), 125);
  assert.equal(viewsFor(500, 2.5), 200_000);
  assert.equal(viewsFor(1, 3), 334);
});

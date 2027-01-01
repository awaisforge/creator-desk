import test from 'node:test';
import assert from 'node:assert/strict';
import tool, { reach } from './reach.js';

test('works out views and hours', () => {
  assert.deepEqual(reach(100_000, 4, 180), { views: 4000, hours: 200 });
});

test('does not go above 100%', () => {
  const rows = Object.fromEntries(tool.run({ impressions: '100', rate: '100', duration: '60' }).rows);
  assert.equal(rows['Extra views from 1 point more'], '0');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import tool from './engagement.js';

test('compares with 1,000 views', () => {
  const { rows } = tool.run({ views: '12000', likes: '540', comments: '66', subscribers: '48' });
  assert.deepEqual(rows.map((row) => row[1]), ['45', '5.5', '4']);
});

test('needs at least one view', () => {
  assert.throws(() => tool.run({ views: '0', likes: '1', comments: '1', subscribers: '1' }), /1 or more/);
});

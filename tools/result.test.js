import test from 'node:test';
import assert from 'node:assert/strict';
import { count, lines, number, orOk } from './result.js';

test('counts an emoji as one character', () => {
  assert.equal(count('Hi 🎬'), 4);
});

test('splits text into lines without blanks', () => {
  assert.deepEqual(lines(' a \r\n\n b'), ['a', 'b']);
});

test('reads numbers with thousands separators', () => {
  assert.equal(number('12,500', 'Views'), 12500);
});

test('explains numbers it cannot use', () => {
  assert.throws(() => number('', 'Views'), /Views must be a number/);
  assert.throws(() => number('-1', 'Views'), /0 or more/);
  assert.throws(() => number('101', 'Share', { max: 100 }), /100 or less/);
});

test('shows a good message only when there are no problems', () => {
  assert.deepEqual(orOk([], 'Fine'), [{ level: 'ok', text: 'Fine' }]);
  assert.deepEqual(orOk(['problem'], 'Fine'), ['problem']);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { checkHashtags, findHashtags } from './hashtags.js';

test('finds hashtags in any language', () => {
  assert.deepEqual(findHashtags('#one (#two) #سائنس'), ['#one', '#two', '#سائنس']);
});

test('skips links and lone signs', () => {
  assert.deepEqual(findHashtags('https://example.com/a#part and # alone'), []);
});

test('finds too many hashtags', () => {
  assert.equal(checkHashtags(Array(60).fill('#a'))[0].level, 'ok');
  assert.equal(checkHashtags(Array(61).fill('#a'))[0].level, 'error');
});

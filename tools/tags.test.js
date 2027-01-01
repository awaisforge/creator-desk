import test from 'node:test';
import assert from 'node:assert/strict';
import { checkTags, fitTags, parseTags, tagsLength } from './tags.js';

test('splits on commas and new lines', () => {
  assert.deepEqual(parseTags('a, b\nc,,'), ['a', 'b', 'c']);
});

test('counts commas and the quotes around tags with spaces', () => {
  assert.equal(tagsLength([]), 0);
  assert.equal(tagsLength(['ab', 'c d']), 8);
});

test('warns once about a repeated tag', () => {
  assert.deepEqual(checkTags(['Mic', 'mic', 'mic']).map((check) => check.level), ['warning']);
});

test('keeps later tags that still fit', () => {
  assert.deepEqual(fitTags(['a'.repeat(490), 'b'.repeat(20), 'c', 'C']), ['a'.repeat(490), 'c']);
});

test('finds tags over the limit', () => {
  assert.equal(checkTags(['a'.repeat(500)])[0].level, 'ok');
  assert.match(checkTags(['a'.repeat(510)])[0].text, /10 characters over/);
});

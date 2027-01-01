import test from 'node:test';
import assert from 'node:assert/strict';
import { opening } from './title-compare.js';

test('keeps short titles whole', () => {
  assert.equal(opening('a'.repeat(50)), 'a'.repeat(50));
});

test('cuts long titles after a whole word', () => {
  assert.equal(opening(`${'word '.repeat(9)}longer words`), `${'word '.repeat(9).trim()}…`);
  assert.equal(opening(`${'a'.repeat(50)} b`), `${'a'.repeat(50)}…`);
  assert.equal(opening('a'.repeat(60)), `${'a'.repeat(50)}…`);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { checkDescription } from './description.js';

test('accepts 5,000 characters', () => {
  assert.equal(checkDescription('a'.repeat(5000))[0].level, 'ok');
});

test('rejects longer text and angle brackets', () => {
  assert.match(checkDescription('a'.repeat(6200))[0].text, /1,200 characters too long/);
  assert.equal(checkDescription('<b>bold</b>')[0].level, 'error');
});

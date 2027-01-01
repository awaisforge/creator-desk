import test from 'node:test';
import assert from 'node:assert/strict';
import { checkTitle } from './title.js';

const levels = (title) => checkTitle(title).map((check) => check.level);

test('accepts a title of 100 characters', () => {
  assert.deepEqual(levels('a'.repeat(100)), ['ok']);
});

test('rejects a title that is empty, too long or has angle brackets', () => {
  assert.deepEqual(levels('  '), ['error']);
  assert.match(checkTitle('a'.repeat(103))[0].text, /3 characters too long/);
  assert.deepEqual(levels('a < b'), ['error']);
});

test('warns about capitals, but not in scripts without them', () => {
  assert.deepEqual(levels('WATCH THIS'), ['warning']);
  assert.deepEqual(levels('مائیکروفون کیسے کام کرتا ہے'), ['ok']);
});

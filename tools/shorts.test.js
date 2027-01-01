import test from 'node:test';
import assert from 'node:assert/strict';
import { checkShort } from './shorts.js';

const isShort = (...values) => checkShort(...values).every((check) => check.level === 'ok');

test('accepts square and vertical videos up to 3 minutes', () => {
  assert.ok(isShort(1080, 1920, 180));
  assert.ok(isShort(1080, 1080, 30));
});

test('explains why a video is not a Short', () => {
  assert.ok(!isShort(1920, 1080, 30));
  assert.ok(!isShort(1080, 1920, 181));
  assert.equal(checkShort(1920, 1080, 200).length, 3);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { aspectRatio, crop } from './aspect.js';

test('simplifies the ratio', () => {
  assert.equal(aspectRatio(1920, 1080), '16:9');
  assert.equal(aspectRatio(1080, 1350), '4:5');
});

test('finds the largest crop', () => {
  assert.deepEqual(crop(3840, 2160, 16 / 9), [3840, 2160]);
  assert.deepEqual(crop(1920, 1080, 9 / 16), [606, 1080]);
  assert.deepEqual(crop(1080, 1920, 16 / 9), [1080, 606]);
});

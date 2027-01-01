import test from 'node:test';
import assert from 'node:assert/strict';
import { checkThumbnail } from './thumbnail.js';

const levels = (width, height, size = 1000) => checkThumbnail({ width, height, size }).map((check) => check.level);

test('accepts normal and vertical thumbnails', () => {
  assert.deepEqual(levels(1280, 720), ['ok']);
  assert.deepEqual(levels(1080, 1920), ['ok']);
});

test('finds images that are too small, too large or the wrong shape', () => {
  assert.deepEqual(levels(320, 180), ['error']);
  assert.deepEqual(levels(1280, 720, 51 * 1024 * 1024), ['error']);
  assert.deepEqual(levels(1000, 1000), ['warning']);
});

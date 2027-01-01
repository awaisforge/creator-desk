import test from 'node:test';
import assert from 'node:assert/strict';
import { shortLink } from './link-time.js';

test('removes tracking and adds the start', () => {
  assert.equal(shortLink('https://youtu.be/jNQXAC9IVRw?si=abc', '1:30'), 'https://youtu.be/jNQXAC9IVRw?t=90');
});

test('leaves out a start of zero', () => {
  assert.equal(shortLink('jNQXAC9IVRw', ''), 'https://youtu.be/jNQXAC9IVRw');
});

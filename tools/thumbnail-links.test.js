import test from 'node:test';
import assert from 'node:assert/strict';
import { thumbnailLinks } from './thumbnail-links.js';

test('links every size', () => {
  const links = thumbnailLinks('https://youtu.be/jNQXAC9IVRw');
  assert.equal(links.length, 5);
  assert.equal(links[0].href, 'https://i.ytimg.com/vi/jNQXAC9IVRw/maxresdefault.jpg');
});

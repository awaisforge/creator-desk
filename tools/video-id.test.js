import test from 'node:test';
import assert from 'node:assert/strict';
import { videoId } from './video-id.js';

test('reads every kind of link', () => {
  for (const link of [
    'jNQXAC9IVRw',
    'https://www.youtube.com/watch?v=jNQXAC9IVRw&t=10s',
    'youtube.com/watch?app=desktop&v=jNQXAC9IVRw',
    'https://youtu.be/jNQXAC9IVRw?si=abc',
    'https://m.youtube.com/shorts/jNQXAC9IVRw',
    'https://www.youtube.com/live/jNQXAC9IVRw',
    'https://www.youtube-nocookie.com/embed/jNQXAC9IVRw',
  ]) assert.equal(videoId(link), 'jNQXAC9IVRw', link);
});

test('explains links it cannot use', () => {
  assert.throws(() => videoId('https://example.com/watch?v=jNQXAC9IVRw'), /not a YouTube link/);
  assert.throws(() => videoId('https://youtube.com.example.com/watch?v=jNQXAC9IVRw'), /not a YouTube link/);
  assert.throws(() => videoId('https://www.youtube.com/@jawed'), /no video/);
  assert.throws(() => videoId(''), /not a link/);
});

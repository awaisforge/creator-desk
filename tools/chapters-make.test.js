import test from 'node:test';
import assert from 'node:assert/strict';
import { makeChapters } from './chapters-make.js';

test('adds up the lengths', () => {
  assert.deepEqual(makeChapters('Intro, 0:15\nFirst, second, 50\nEnd, 1:00'), [
    { start: 0, title: 'Intro' },
    { start: 15, title: 'First, second' },
    { start: 65, title: 'End' },
  ]);
});

test('explains a line it cannot read', () => {
  assert.throws(() => makeChapters('Intro'), /needs a title, a comma/);
  assert.throws(() => makeChapters('Intro, soon'), /not a time/);
});

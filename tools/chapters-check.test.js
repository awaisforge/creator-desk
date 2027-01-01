import test from 'node:test';
import assert from 'node:assert/strict';
import { checkChapters, parseChapters } from './chapters-check.js';

const problems = (text) => checkChapters(parseChapters(text)).map((check) => check.text).join(' ');

test('reads the usual ways to write a chapter', () => {
  assert.deepEqual(parseChapters('Hello\n0:00 Intro\n- [1:30] Next\n1:00:00 – End'), [
    { start: 0, title: 'Intro' },
    { start: 90, title: 'Next' },
    { start: 3600, title: 'End' },
  ]);
});

test('accepts good chapters', () => {
  assert.equal(problems('0:00 A\n0:10 B\n0:20 C'), 'YouTube can show these chapters.');
});

test('explains every rule that is broken', () => {
  assert.match(problems('no times'), /No line starts/);
  assert.match(problems('0:05 A\n0:20 B\n0:40 C'), /must start at 00:00/);
  assert.match(problems('0:00 A\n0:20 B'), /at least 3/);
  assert.match(problems('0:00 A\n0:04 B\n0:40 C'), /lasts 4 s/);
  assert.match(problems('0:00 A\n1:00 B\n0:40 C'), /not later/);
  assert.match(problems('0:00 A\n1:00\n2:00 C'), /no title/);
});

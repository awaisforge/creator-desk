import test from 'node:test';
import assert from 'node:assert/strict';
import { checkSubtitles } from './srt-check.js';

const problems = (...cues) => checkSubtitles(cues.map(([start, end, text]) => ({ start, end, text }))).map((check) => check.text).join(' ');

test('accepts readable subtitles', () => {
  assert.match(problems([0, 2000, 'Hello'], [2000, 4000, 'again']), /easy to read/);
});

test('finds each problem', () => {
  assert.match(problems([2000, 1000, 'Hi']), /ends before it starts/);
  assert.match(problems([0, 1000, 'a'.repeat(21)]), /too fast/);
  assert.match(problems([0, 3000, 'a'], [2000, 4000, 'b']), /Subtitle 2 starts before/);
  assert.match(problems([0, 1000, '']), /no text/);
  assert.match(problems([0, 9000, 'a\nb\nc']), /3 lines/);
  assert.match(problems([0, 9000, 'a'.repeat(43)]), /longer than 42/);
});

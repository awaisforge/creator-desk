import test from 'node:test';
import assert from 'node:assert/strict';
import { shift } from './srt-shift.js';

const cues = [{ start: 0, end: 1000, text: 'a' }, { start: 1000, end: 3000, text: 'b' }];

test('moves subtitles later', () => {
  assert.deepEqual(shift(cues, 500).map((cue) => [cue.start, cue.end]), [[500, 1500], [1500, 3500]]);
});

test('moves subtitles earlier without negative times', () => {
  assert.deepEqual(shift(cues, -1500), [{ start: 0, end: 1500, text: 'b' }]);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { makeSubtitles, wrap } from './srt-make.js';

test('wraps without splitting words', () => {
  const rows = wrap('one two three four five six seven eight nine ten eleven');
  assert.ok(rows.every((row) => row.length <= 42));
  assert.equal(rows.join(' '), 'one two three four five six seven eight nine ten eleven');
  assert.deepEqual(wrap('a'.repeat(50)), ['a'.repeat(50)]);
});

test('fills the whole length without gaps', () => {
  const cues = makeSubtitles('[music] Hi there. This is the second sentence!', 10);
  assert.deepEqual(cues.map((cue) => cue.text), ['Hi there.', 'This is the second sentence!']);
  assert.equal(cues[0].start, 0);
  assert.equal(cues[0].end, cues[1].start);
  assert.equal(cues[1].end, 10000);
});

test('has nothing to show for an empty script', () => {
  assert.deepEqual(makeSubtitles(' [music] ', 10), []);
});

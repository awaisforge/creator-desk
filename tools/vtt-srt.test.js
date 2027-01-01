import test from 'node:test';
import assert from 'node:assert/strict';
import tool from './vtt-srt.js';

test('adds numbers and hours', () => {
  const { output } = tool.run({ text: 'WEBVTT\n\n00:01.000 --> 00:02.000\nHi' });
  assert.equal(output, '1\n00:00:01,000 --> 00:00:02,000\nHi\n');
});

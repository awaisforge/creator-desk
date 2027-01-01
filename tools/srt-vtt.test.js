import test from 'node:test';
import assert from 'node:assert/strict';
import tool from './srt-vtt.js';
import { SAMPLE } from './subtitles.js';

test('converts the example', () => {
  const { output } = tool.run({ text: SAMPLE });
  assert.ok(output.startsWith('WEBVTT\n\n00:00:00.000 --> 00:00:02.500\n'));
  assert.ok(!output.includes(','));
});

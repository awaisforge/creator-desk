import test from 'node:test';
import assert from 'node:assert/strict';
import { formatMs, formatSrt, formatVtt, parseSubtitles, SAMPLE } from './subtitles.js';

test('reads SRT and writes it back unchanged', () => {
  assert.equal(formatSrt(parseSubtitles(SAMPLE)), SAMPLE);
});

test('reads Windows line endings and a byte order mark', () => {
  assert.equal(parseSubtitles(`\uFEFF${SAMPLE.replaceAll('\n', '\r\n')}`).length, 2);
});

test('reads WebVTT with notes, names, settings and short times', () => {
  const text = 'WEBVTT\n\nNOTE a comment\n\nintro\n00:01.000 --> 00:02.000 align:start\nHi';
  assert.deepEqual(parseSubtitles(text), [{ start: 1000, end: 2000, text: 'Hi' }]);
});

test('writes WebVTT', () => {
  assert.equal(formatVtt([{ start: 0, end: 1500, text: 'Hi' }]), 'WEBVTT\n\n00:00:00.000 --> 00:00:01.500\nHi\n');
});

test('writes long times', () => {
  assert.equal(formatMs(3_723_004), '01:02:03,004');
});

test('explains text it cannot read', () => {
  assert.throws(() => parseSubtitles('1\nhello'), /Subtitle 1 has no valid timing/);
  assert.throws(() => parseSubtitles(' '), /no subtitles/);
});

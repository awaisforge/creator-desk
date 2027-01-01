import test from 'node:test';
import assert from 'node:assert/strict';
import { transcript } from './srt-text.js';

test('joins lines and removes tags', () => {
  assert.equal(transcript([{ text: 'One <i>two</i>' }, { text: 'three\nfour' }]), 'One two three four');
});

test('keeps signs that are not tags', () => {
  assert.equal(transcript([{ text: '2 < 3' }]), '2 < 3');
});

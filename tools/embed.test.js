import test from 'node:test';
import assert from 'node:assert/strict';
import { embedCode } from './embed.js';

const base = { link: 'jNQXAC9IVRw', title: 'Zoo', start: '', end: '' };

test('adds start and end only when they are set', () => {
  assert.match(embedCode(base), /embed\/jNQXAC9IVRw"/);
  assert.match(embedCode({ ...base, start: '0:05', end: '0:15' }), /\?start=5&amp;end=15"/);
});

test('escapes the title', () => {
  assert.match(embedCode({ ...base, title: 'A "big" <zoo> & more' }), /title="A &quot;big&quot; &lt;zoo> &amp; more"/);
});

test('rejects an end before the start', () => {
  assert.throws(() => embedCode({ ...base, start: '1:00', end: '0:30' }), /after the start/);
});

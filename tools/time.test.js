import test from 'node:test';
import assert from 'node:assert/strict';
import { formatTime, parseTime } from './time.js';

test('reads seconds, minutes and hours', () => {
  assert.equal(parseTime('90'), 90);
  assert.equal(parseTime(' 1:30 '), 90);
  assert.equal(parseTime('1:02:03'), 3723);
  assert.equal(parseTime('0:01.5'), 1.5);
});

test('rejects text that is not a time', () => {
  for (const text of ['', 'abc', '1:75', '1:75:00', '-5', '1:2:3:4']) assert.throws(() => parseTime(text), /not a time/);
});

test('writes times, rounding up to the next minute when needed', () => {
  assert.equal(formatTime(5), '00:05');
  assert.equal(formatTime(59.7), '01:00');
  assert.equal(formatTime(3723), '1:02:03');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { toMoment } from './timezone.js';

const utc = (local, zone) => new Date(toMoment(local, zone)).toISOString().slice(0, 16);

test('converts local time to UTC', () => {
  assert.equal(utc('2027-01-15T18:00', 'Asia/Karachi'), '2027-01-15T13:00');
  assert.equal(utc('2027-01-15T18:00', 'Asia/Kolkata'), '2027-01-15T12:30');
});

test('follows summer time, also on the day it starts', () => {
  assert.equal(utc('2027-07-01T12:00', 'America/New_York'), '2027-07-01T16:00');
  assert.equal(utc('2027-03-14T01:30', 'America/New_York'), '2027-03-14T06:30');
  assert.equal(utc('2027-03-14T12:00', 'America/New_York'), '2027-03-14T16:00');
});

test('needs a time', () => {
  assert.throws(() => toMoment('', 'Asia/Karachi'), /date and time/);
});

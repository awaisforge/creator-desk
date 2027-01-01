import test from 'node:test';
import assert from 'node:assert/strict';
import { plan, toCsv } from './schedule.js';

test('spreads videos over the calendar', () => {
  const dates = plan(['a', 'b'], '2027-02-27', 3).map((item) => item.date.toISOString().slice(0, 10));
  assert.deepEqual(dates, ['2027-02-27', '2027-03-02']);
});

test('writes CSV with quotes where needed', () => {
  assert.equal(toCsv(plan(['Say "hi", twice'], '2027-01-04', 1)), 'date,day,title\n2027-01-04,Monday,"Say ""hi"", twice"');
});

test('needs a first date', () => {
  assert.throws(() => plan(['a'], '', 1), /first date/);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import tool, { countWords } from './script-time.js';

test('counts words without notes', () => {
  assert.equal(countWords("[music] It's a well-known trick – really."), 5);
  assert.equal(countWords('یہ ایک مثال ہے'), 4);
  assert.equal(countWords(''), 0);
});

test('turns words into time', () => {
  const rows = Object.fromEntries(tool.run({ text: 'word '.repeat(300), speed: '150' }).rows);
  assert.equal(rows['Reading time'], '02:00');
  assert.throws(() => tool.run({ text: 'a', speed: '0' }), /1 or more/);
});

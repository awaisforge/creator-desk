import test from 'node:test';
import assert from 'node:assert/strict';
import tool from './speed.js';

test('works out both directions', () => {
  assert.deepEqual(tool.run({ length: '4:00', speed: '2', target: '3:00' }).rows, [
    ['Length at 2×', '02:00'],
    ['Speed to fit 03:00', '1.33×'],
  ]);
});

test('rejects zero', () => {
  assert.throws(() => tool.run({ length: '4:00', speed: '0', target: '3:00' }), /Speed must be/);
  assert.throws(() => tool.run({ length: '4:00', speed: '1', target: '0' }), /more than 0/);
});

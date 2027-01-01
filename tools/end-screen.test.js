import test from 'node:test';
import assert from 'node:assert/strict';
import tool, { endScreenStart } from './end-screen.js';

test('counts back from the end', () => {
  assert.equal(endScreenStart(510, 20), 490);
});

test('rejects short videos and lengths YouTube does not allow', () => {
  assert.throws(() => endScreenStart(24, 5), /at least 25/);
  assert.throws(() => tool.run({ length: '2:00', seconds: '30' }), /20 or less/);
});

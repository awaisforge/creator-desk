import test from 'node:test';
import assert from 'node:assert/strict';
import tool, { gigabytes } from './file-size.js';

test('adds video and audio', () => {
  assert.equal(gigabytes(7.616, 1000), 1);
});

test('uses the higher bitrate for high frame rates', () => {
  const rows = Object.fromEntries(tool.run({ quality: '1080p', rate: '48 to 60', length: '10:00' }).rows);
  assert.equal(rows['Video bitrate'], '12 Mbps');
  assert.equal(rows['File size'], 'about 929 MB');
});

test('finds videos over the upload limits', () => {
  const { checks } = tool.run({ quality: '2160p (4K)', rate: '48 to 60', length: '13:00:00' });
  assert.deepEqual(checks.map((check) => check.level), ['error', 'error']);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { tools } from './index.js';

const SAMPLE_IMAGE = { name: 'sample.png', size: 1000, width: 1280, height: 720 };

test('every tool has its own id', () => {
  assert.equal(new Set(tools.map((tool) => tool.id)).size, tools.length);
});

for (const tool of tools) {
  test(`${tool.id} is complete and its example works`, () => {
    for (const key of ['name', 'group', 'intro']) assert.ok(tool[key], key);
    const values = tool.fields.map((field) => [field.id, field.type === 'image' ? SAMPLE_IMAGE : field.value]);
    const result = tool.run(Object.fromEntries(values));
    assert.ok(result.rows || result.checks || result.output || result.links);
    assert.ok(!(result.checks ?? []).some((check) => check.level === 'error'));
  });
}

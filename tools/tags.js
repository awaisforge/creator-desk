import { error, orOk, warning } from './result.js';

export const MAX_TAGS = 500;

export const parseTags = (text) => text.split(/[,\n]/).map((tag) => tag.trim()).filter(Boolean);

/** Commas count, and a tag with a space counts as if it were in quotes. */
export const tagsLength = (tags) =>
  tags.reduce((total, tag) => total + [...tag].length + (tag.includes(' ') ? 2 : 0), 0) + Math.max(tags.length - 1, 0);

const key = (tag) => tag.toLowerCase();

export function checkTags(tags) {
  const checks = [];
  const extra = tagsLength(tags) - MAX_TAGS;
  if (extra > 0) checks.push(error(`The tags are ${extra} characters over the limit.`));
  const repeated = tags.filter((tag, position) => tags.findIndex((other) => key(other) === key(tag)) < position);
  for (const tag of new Set(repeated)) checks.push(warning(`"${tag}" is listed more than once.`));
  return orOk(checks, 'The tags fit.');
}

/** Keeps the order, drops repeats and leaves out tags that would go over the limit. */
export function fitTags(tags) {
  const kept = [];
  for (const tag of tags) {
    const isNew = !kept.some((other) => key(other) === key(tag));
    if (isNew && tagsLength([...kept, tag]) <= MAX_TAGS) kept.push(tag);
  }
  return kept;
}

export default {
  id: 'tags',
  name: 'Tag counter',
  group: 'Title and description',
  intro: 'Counts tags against the limit of 500 characters, including the ones YouTube adds.',
  fields: [
    {
      id: 'text',
      label: 'Tags, separated by commas or new lines',
      type: 'textarea',
      rows: 5,
      value: 'microphone, how a microphone works, science, sound',
    },
  ],
  run({ text }) {
    const tags = parseTags(text);
    return {
      rows: [['Tags', String(tags.length)], ['Characters', `${tagsLength(tags)} of ${MAX_TAGS}`]],
      checks: checkTags(tags),
      output: fitTags(tags).join(', '),
    };
  },
};

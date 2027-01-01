import { error, orOk } from './result.js';

export const MAX_TAGS = 500;

export const parseTags = (text) => text.split(/[,\n]/).map((tag) => tag.trim()).filter(Boolean);

/** Commas count, and a tag with a space counts as if it were in quotes. */
export const tagsLength = (tags) =>
  tags.reduce((total, tag) => total + [...tag].length + (tag.includes(' ') ? 2 : 0), 0) + Math.max(tags.length - 1, 0);

export function checkTags(tags) {
  const extra = tagsLength(tags) - MAX_TAGS;
  return orOk(extra > 0 ? [error(`The tags are ${extra} characters over the limit.`)] : [], 'The tags fit.');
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
    };
  },
};

import { error, orOk, warning } from './result.js';

export const MAX_HASHTAGS = 60;

/** A hashtag starts after a space or at the start, so links such as /page#part are skipped. */
export const findHashtags = (text) => [...text.matchAll(/(?<![^\s(,])#([\p{L}\p{M}\p{N}_]+)/gu)].map((match) => `#${match[1]}`);

export function checkHashtags(tags) {
  const checks = [];
  if (tags.length > MAX_HASHTAGS) {
    checks.push(error(`There are ${tags.length} hashtags. YouTube ignores all of them above ${MAX_HASHTAGS}.`));
  }
  if (!tags.length) checks.push(warning('There are no hashtags.'));
  return orOk(checks, 'The number of hashtags is fine.');
}

export default {
  id: 'hashtags',
  name: 'Hashtag finder',
  group: 'Title and description',
  intro: 'Finds the hashtags in a title and description. YouTube ignores them all when there are more than 60.',
  fields: [
    { id: 'text', label: 'Title and description', type: 'textarea', value: 'How a microphone works\n\n#science #howitworks' },
  ],
  run({ text }) {
    const tags = findHashtags(text);
    return { rows: [['Hashtags', `${tags.length} of ${MAX_HASHTAGS}`]], checks: checkHashtags(tags), output: tags.join(' ') };
  },
};

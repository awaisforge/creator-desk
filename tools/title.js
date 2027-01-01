import { count, error, orOk, warning } from './result.js';

export const MAX_TITLE = 100;

export function checkTitle(title) {
  const checks = [];
  const length = count(title);
  if (!title.trim()) return [error('The title is empty.')];
  if (length > MAX_TITLE) checks.push(error(`The title is ${length - MAX_TITLE} characters too long.`));
  if (/[<>]/.test(title)) checks.push(error('YouTube does not accept < or > in a title.'));
  if (/\p{L}/u.test(title) && title === title.toUpperCase() && title !== title.toLowerCase()) {
    checks.push(warning('The whole title is in capitals, which is harder to read.'));
  }
  return orOk(checks, 'YouTube will accept this title.');
}

export default {
  id: 'title',
  name: 'Title checker',
  group: 'Title and description',
  intro: 'Checks a title against the rules YouTube applies when you upload.',
  fields: [{ id: 'title', label: 'Title', value: 'How a microphone turns sound into electricity' }],
  run: ({ title }) => ({
    rows: [['Characters', `${count(title)} of ${MAX_TITLE}`]],
    checks: checkTitle(title),
  }),
};

import { count, error, format, orOk } from './result.js';

export const MAX_DESCRIPTION = 5000;

export function checkDescription(text) {
  const checks = [];
  const extra = count(text) - MAX_DESCRIPTION;
  if (extra > 0) checks.push(error(`The description is ${format(extra)} characters too long.`));
  if (/[<>]/.test(text)) checks.push(error('YouTube does not accept < or > in a description.'));
  return orOk(checks, 'YouTube will accept this description.');
}

export default {
  id: 'description',
  name: 'Description checker',
  group: 'Title and description',
  intro: 'Counts a description and shows the part people see before they click "more".',
  fields: [
    {
      id: 'text',
      label: 'Description',
      type: 'textarea',
      value: 'A microphone is a tiny generator. See how your voice becomes an electric signal.\n\n#science',
    },
  ],
  run: ({ text }) => ({
    rows: [
      ['Characters', `${format(count(text))} of ${format(MAX_DESCRIPTION)}`],
      ['First line', text.trim().split('\n')[0] || '(empty)'],
    ],
    checks: checkDescription(text),
  }),
};

import { lines, number } from './result.js';

const DAY = 86_400_000;

/** Gives every title a date. Works in UTC, so clock changes cannot move a day. */
export function plan(titles, first, days) {
  const start = Date.parse(`${first}T00:00:00Z`);
  if (Number.isNaN(start)) throw new Error('Choose the first date.');
  return titles.map((title, position) => ({ title, date: new Date(start + position * days * DAY) }));
}

const cell = (text) => (/[",]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text);

export const toCsv = (items) =>
  ['date,day,title', ...items.map(({ title, date }) => {
    const day = date.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });
    return `${date.toISOString().slice(0, 10)},${day},${cell(title)}`;
  })].join('\n');

export default {
  id: 'schedule',
  name: 'Upload planner',
  group: 'Planning',
  intro: 'Gives every video a date. Save the plan and open it in Excel or Google Sheets.',
  fields: [
    { id: 'first', label: 'First upload', type: 'date', value: '2027-01-04' },
    { id: 'days', label: 'Days between uploads', type: 'number', value: '3' },
    { id: 'titles', label: 'One video per line', type: 'textarea', value: 'How a microphone works\nHow a speaker works\nWhy headphones cancel noise' },
  ],
  run: ({ first, days, titles }) => ({
    output: toCsv(plan(lines(titles), first, Math.round(number(days, 'Days', { min: 1, max: 365 })))),
    file: 'upload-plan.csv',
  }),
};

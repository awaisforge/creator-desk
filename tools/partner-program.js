import { format, number, ok, warning } from './result.js';

const SUBSCRIBERS = 1000;
const HOURS = 4000;
const SHORTS_VIEWS = 10_000_000;

export function progress(subscribers, hours, shortsViews) {
  return {
    subscribers: Math.min(subscribers / SUBSCRIBERS, 1),
    hours: Math.min(hours / HOURS, 1),
    shorts: Math.min(shortsViews / SHORTS_VIEWS, 1),
    ready: subscribers >= SUBSCRIBERS && (hours >= HOURS || shortsViews >= SHORTS_VIEWS),
  };
}

const show = (share, goal) => `${Math.floor(share * 100)}% of ${format(goal)}`;

export default {
  id: 'partner-program',
  name: 'Partner Program progress',
  group: 'Numbers',
  intro: 'For ad revenue you need 1,000 subscribers, and either 4,000 watch hours in 12 months or 10 million Shorts views in 90 days.',
  fields: [
    { id: 'subscribers', label: 'Subscribers', type: 'number', value: '640' },
    { id: 'hours', label: 'Qualified watch hours in the last 12 months', type: 'number', value: '2100' },
    { id: 'shorts', label: 'Qualified Shorts views in the last 90 days', type: 'number', value: '0' },
  ],
  run(values) {
    const result = progress(
      number(values.subscribers, 'Subscribers'),
      number(values.hours, 'Watch hours'),
      number(values.shorts, 'Shorts views'),
    );
    return {
      rows: [
        ['Subscribers', show(result.subscribers, SUBSCRIBERS)],
        ['Watch hours', show(result.hours, HOURS)],
        ['Shorts views', show(result.shorts, SHORTS_VIEWS)],
      ],
      checks: [result.ready ? ok('You can apply. YouTube then reviews the channel.') : warning('Not there yet.')],
    };
  },
};

import { format, number } from './result.js';
import { parseTime } from './time.js';

export function reach(impressions, rate, seconds) {
  const views = impressions * (rate / 100);
  return { views, hours: (views * seconds) / 3600 };
}

export default {
  id: 'reach',
  name: 'Click-through calculator',
  group: 'Numbers',
  intro: 'Shows what a better thumbnail or a longer watch time would change. It covers views from impressions only.',
  fields: [
    { id: 'impressions', label: 'Impressions', type: 'number', value: '100000' },
    { id: 'rate', label: 'Click-through rate in %', type: 'number', value: '4' },
    { id: 'duration', label: 'Average view duration', value: '3:30' },
  ],
  run(values) {
    const impressions = number(values.impressions, 'Impressions');
    const rate = number(values.rate, 'The click-through rate', { max: 100 });
    const seconds = parseTime(values.duration);
    const now = reach(impressions, rate, seconds);
    const better = reach(impressions, Math.min(rate + 1, 100), seconds);
    return {
      rows: [
        ['Views', format(now.views)],
        ['Watch time', `${format(now.hours)} hours`],
        ['Extra views from 1 point more', format(better.views - now.views)],
        ['Extra watch time', `${format(better.hours - now.hours)} hours`],
      ],
    };
  },
};

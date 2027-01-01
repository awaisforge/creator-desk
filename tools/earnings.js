import { format, number } from './result.js';

/** RPM is what a creator earns for 1,000 views, after YouTube's share. */
export const earnings = (views, rpm) => (views / 1000) * rpm;
export const viewsFor = (amount, rpm) => Math.ceil((amount / rpm) * 1000);

const money = (amount) => amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

export default {
  id: 'earnings',
  name: 'Earnings calculator',
  group: 'Numbers',
  intro: 'Uses your own RPM from YouTube Studio. RPM differs a lot between topics and countries, so other people\'s numbers rarely fit.',
  fields: [
    { id: 'views', label: 'Views', type: 'number', value: '50000' },
    { id: 'rpm', label: 'RPM in dollars', type: 'number', value: '2.50' },
    { id: 'goal', label: 'Goal in dollars', type: 'number', value: '500' },
  ],
  run(values) {
    const rpm = number(values.rpm, 'RPM', { min: 0.01 });
    const goal = number(values.goal, 'The goal');
    return {
      rows: [
        ['Estimated earnings', money(earnings(number(values.views, 'Views'), rpm))],
        [`Views for ${money(goal)}`, format(viewsFor(goal, rpm))],
      ],
    };
  },
};

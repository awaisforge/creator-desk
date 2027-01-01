import { format, number } from './result.js';

export const perThousand = (amount, views) => (amount / views) * 1000;

export default {
  id: 'engagement',
  name: 'Engagement calculator',
  group: 'Numbers',
  intro: 'Makes videos with different view counts comparable.',
  fields: [
    { id: 'views', label: 'Views', type: 'number', value: '12000' },
    { id: 'likes', label: 'Likes', type: 'number', value: '540' },
    { id: 'comments', label: 'Comments', type: 'number', value: '66' },
    { id: 'subscribers', label: 'New subscribers', type: 'number', value: '48' },
  ],
  run(values) {
    const views = number(values.views, 'Views', { min: 1 });
    const row = (id, name) => [`${name} per 1,000 views`, format(perThousand(number(values[id], name), views), 1)];
    return { rows: [row('likes', 'Likes'), row('comments', 'Comments'), row('subscribers', 'Subscribers')] };
  },
};

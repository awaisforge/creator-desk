import { number, ok, warning } from './result.js';

/** Area under the normal curve beyond z (Abramowitz and Stegun 26.2.17). */
function tail(z) {
  const t = 1 / (1 + 0.2316419 * z);
  const sum = t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return (Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI)) * sum;
}

/** Two-proportion z-test: how likely is a gap this large if both are equally good? */
export function compare(clicksA, shownA, clicksB, shownB) {
  const a = clicksA / shownA;
  const b = clicksB / shownB;
  const shared = (clicksA + clicksB) / (shownA + shownB);
  const spread = Math.sqrt(shared * (1 - shared) * (1 / shownA + 1 / shownB));
  return { a, b, chance: spread ? 2 * tail(Math.abs(a - b) / spread) : 1 };
}

const percent = (share) => `${(share * 100).toFixed(2)}%`;

export default {
  id: 'ab-test',
  name: 'Thumbnail comparison',
  group: 'Numbers',
  intro: 'Shows if one thumbnail really gets more clicks, or if the gap could be luck. Compare similar periods and audiences.',
  fields: [
    { id: 'shownA', label: 'A: impressions', type: 'number', value: '10000' },
    { id: 'clicksA', label: 'A: clicks', type: 'number', value: '400' },
    { id: 'shownB', label: 'B: impressions', type: 'number', value: '10000' },
    { id: 'clicksB', label: 'B: clicks', type: 'number', value: '480' },
  ],
  run(values) {
    const shownA = number(values.shownA, 'Impressions for A', { min: 1 });
    const shownB = number(values.shownB, 'Impressions for B', { min: 1 });
    const clicksA = number(values.clicksA, 'Clicks for A', { max: shownA });
    const clicksB = number(values.clicksB, 'Clicks for B', { max: shownB });
    const { a, b, chance } = compare(clicksA, shownA, clicksB, shownB);
    const clear = chance < 0.05;
    return {
      rows: [
        ['Click-through rate of A', percent(a)],
        ['Click-through rate of B', percent(b)],
        ['Chance of a gap this large by luck', chance < 0.001 ? 'less than 0.1%' : `${(chance * 100).toFixed(1)}%`],
      ],
      checks: [clear ? ok(`${a > b ? 'A' : 'B'} gets more clicks.`) : warning('There is no clear winner yet.')],
    };
  },
};

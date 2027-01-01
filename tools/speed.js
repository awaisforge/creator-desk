import { number } from './result.js';
import { formatTime, parseTime } from './time.js';

export const atSpeed = (seconds, speed) => seconds / speed;
export const speedToFit = (seconds, target) => seconds / target;

export default {
  id: 'speed',
  name: 'Speed calculator',
  group: 'Video and images',
  intro: 'Shows how long a clip lasts when you speed it up, and the speed that makes it fit.',
  fields: [
    { id: 'length', label: 'Length of the clip', value: '4:00' },
    { id: 'speed', label: 'Speed', type: 'number', value: '1.25' },
    { id: 'target', label: 'Length it should fit in', value: '3:00' },
  ],
  run({ length, speed, target }) {
    const seconds = parseTime(length);
    const wanted = parseTime(target);
    if (!wanted) throw new Error('The length it should fit in must be more than 0.');
    const rate = number(speed, 'Speed', { min: 0.01 });
    return {
      rows: [
        [`Length at ${rate}×`, formatTime(atSpeed(seconds, rate))],
        [`Speed to fit ${formatTime(wanted)}`, `${speedToFit(seconds, wanted).toFixed(2)}×`],
      ],
    };
  },
};

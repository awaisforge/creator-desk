import { number } from './result.js';
import { formatTime, parseTime } from './time.js';

const MIN_VIDEO = 25;

export function endScreenStart(length, seconds) {
  if (length < MIN_VIDEO) throw new Error(`A video needs at least ${MIN_VIDEO} seconds to have an end screen.`);
  return length - seconds;
}

export default {
  id: 'end-screen',
  name: 'End screen planner',
  group: 'Video and images',
  intro: 'Shows when the end screen starts, so you can leave room for it. It lasts 5 to 20 seconds.',
  fields: [
    { id: 'length', label: 'Length of the video', value: '8:30' },
    { id: 'seconds', label: 'End screen in seconds', type: 'number', value: '20' },
  ],
  run({ length, seconds }) {
    const time = number(seconds, 'The end screen', { min: 5, max: 20 });
    return { rows: [['End screen starts at', formatTime(endScreenStart(parseTime(length), time))]] };
  },
};

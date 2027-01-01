import { number, ok, warning } from './result.js';
import { parseTime } from './time.js';

const MAX_SECONDS = 180;

export function checkShort(width, height, seconds) {
  const reasons = [];
  if (width > height) reasons.push(warning('It is wider than it is tall.'));
  if (seconds > MAX_SECONDS) reasons.push(warning('It is longer than 3 minutes.'));
  return reasons.length
    ? [...reasons, warning('YouTube will treat it as a normal video.')]
    : [ok('YouTube will treat it as a Short.')];
}

export default {
  id: 'shorts',
  name: 'Shorts checker',
  group: 'Video and images',
  intro: 'A new upload is a Short when it is square or vertical and 3 minutes long at most.',
  fields: [
    { id: 'width', label: 'Width in pixels', type: 'number', value: '1080' },
    { id: 'height', label: 'Height in pixels', type: 'number', value: '1920' },
    { id: 'length', label: 'Length', value: '0:45' },
  ],
  run: ({ width, height, length }) => ({
    checks: checkShort(number(width, 'Width', { min: 1 }), number(height, 'Height', { min: 1 }), parseTime(length)),
  }),
};

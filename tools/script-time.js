import { format, number } from './result.js';
import { formatTime } from './time.js';

/** Counts words, leaving out stage directions in [square brackets]. */
export const countWords = (text) => (text.replace(/\[[^\]]*\]/g, ' ').match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}'’-]*/gu) ?? []).length;

export default {
  id: 'script-time',
  name: 'Script timer',
  group: 'Title and description',
  intro: 'Estimates the length of a voice-over. Notes in [square brackets] are not counted.',
  fields: [
    { id: 'speed', label: 'Words per minute', type: 'number', value: '150' },
    {
      id: 'text',
      label: 'Script',
      type: 'textarea',
      rows: 12,
      value: '[close-up of a microphone]\nEvery microphone hides a tiny generator. When you speak, your voice pushes on a thin sheet.',
    },
  ],
  run({ text, speed }) {
    const words = countWords(text);
    const perMinute = number(speed, 'Words per minute', { min: 1 });
    return { rows: [['Words', format(words)], ['Reading time', formatTime((words / perMinute) * 60)]] };
  },
};

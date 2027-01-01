import { count, number } from './result.js';
import { countWords } from './script-time.js';
import { formatSrt } from './subtitles.js';

const MAX_LINE = 42;

/** Breaks text into lines of 42 characters at most, without splitting words. */
export function wrap(text) {
  const rows = [''];
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const longer = `${rows.at(-1)} ${word}`.trim();
    if (count(longer) <= MAX_LINE || !rows.at(-1)) rows[rows.length - 1] = longer;
    else rows.push(word);
  }
  return rows.filter(Boolean);
}

/** Two lines per subtitle. A new sentence starts a new subtitle. Time is shared by length. */
export function makeSubtitles(script, seconds) {
  const sentences = script.replace(/\[[^\]]*\]/g, ' ').match(/[^.!?۔؟\n]+[.!?۔؟]*/g) ?? [];
  const texts = sentences.flatMap((sentence) => {
    const rows = wrap(sentence);
    return rows.flatMap((_, row) => (row % 2 ? [] : [rows.slice(row, row + 2).join('\n')]));
  });
  const total = texts.reduce((sum, text) => sum + count(text), 0);
  let done = 0;
  return texts.map((text) => {
    const start = Math.round((done / total) * seconds * 1000);
    done += count(text);
    return { start, end: Math.round((done / total) * seconds * 1000), text };
  });
}

export default {
  id: 'srt-make',
  name: 'Subtitle maker',
  group: 'Subtitles',
  intro: 'Makes a first draft of subtitles from a script. The times are estimates, so check them against the recording.',
  fields: [
    { id: 'seconds', label: 'Length of the voice-over in seconds (0 to estimate it at 150 words per minute)', type: 'number', value: '0' },
    {
      id: 'text',
      label: 'Script',
      type: 'textarea',
      rows: 12,
      value: 'Every microphone hides a tiny generator. When you speak, your voice pushes on a thin sheet called the diaphragm.',
    },
  ],
  run({ text, seconds }) {
    const length = number(seconds, 'Length') || (countWords(text) / 150) * 60;
    const cues = makeSubtitles(text, length);
    if (!cues.length) throw new Error('The script is empty.');
    return { rows: [['Subtitles', String(cues.length)]], output: formatSrt(cues), file: 'subtitles.srt' };
  },
};

import { count, format } from './result.js';
import { parseSubtitles, SAMPLE } from './subtitles.js';

/** Returns the spoken words as one paragraph, without tags such as <i>. */
export const transcript = (cues) =>
  cues.map((cue) => cue.text).join(' ').replace(/<\/?[a-z][^>]*>/gi, '').replace(/\s+/g, ' ').trim();

export default {
  id: 'srt-text',
  name: 'Transcript maker',
  group: 'Subtitles',
  intro: 'Removes the numbers and times from subtitles, so you can use the text in a description or blog post.',
  fields: [{ id: 'text', label: 'SRT or WebVTT subtitles', type: 'textarea', rows: 12, value: SAMPLE }],
  run({ text }) {
    const output = transcript(parseSubtitles(text));
    return { rows: [['Characters', format(count(output))]], output, file: 'transcript.txt' };
  },
};

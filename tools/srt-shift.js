import { number } from './result.js';
import { formatSrt, parseSubtitles, SAMPLE } from './subtitles.js';

/** Moves every subtitle. The ones that would end before the video starts are left out. */
export const shift = (cues, ms) =>
  cues
    .filter((cue) => cue.end + ms > 0)
    .map((cue) => ({ ...cue, start: Math.max(cue.start + ms, 0), end: cue.end + ms }));

export default {
  id: 'srt-shift',
  name: 'Subtitle shifter',
  group: 'Subtitles',
  intro: 'Fixes subtitles that are all early or late by the same amount.',
  fields: [
    { id: 'seconds', label: 'Seconds to add (use a minus to show them earlier)', type: 'number', value: '1.5' },
    { id: 'text', label: 'SRT or WebVTT subtitles', type: 'textarea', rows: 12, value: SAMPLE },
  ],
  run({ text, seconds }) {
    const ms = Math.round(number(seconds, 'Seconds', { min: -Infinity }) * 1000);
    return { output: formatSrt(shift(parseSubtitles(text), ms)), file: 'subtitles.srt' };
  },
};

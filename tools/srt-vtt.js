import { formatVtt, parseSubtitles, SAMPLE } from './subtitles.js';

export default {
  id: 'srt-vtt',
  name: 'SRT to WebVTT',
  group: 'Subtitles',
  intro: 'Converts SRT subtitles to WebVTT, the format that websites use.',
  fields: [{ id: 'text', label: 'SRT subtitles', type: 'textarea', rows: 12, value: SAMPLE }],
  run: ({ text }) => ({ output: formatVtt(parseSubtitles(text)), file: 'subtitles.vtt' }),
};

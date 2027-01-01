import { formatSrt, parseSubtitles } from './subtitles.js';

export default {
  id: 'vtt-srt',
  name: 'WebVTT to SRT',
  group: 'Subtitles',
  intro: 'Converts WebVTT subtitles to SRT, the format that most video editors open.',
  fields: [
    {
      id: 'text',
      label: 'WebVTT subtitles',
      type: 'textarea',
      rows: 12,
      value: 'WEBVTT\n\n00:00.000 --> 00:02.500\nA microphone is a tiny generator.',
    },
  ],
  run: ({ text }) => ({ output: formatSrt(parseSubtitles(text)), file: 'subtitles.srt' }),
};

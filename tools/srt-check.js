import { count, error, orOk, warning } from './result.js';
import { parseSubtitles, SAMPLE } from './subtitles.js';

const MAX_LINES = 2;
const MAX_LINE = 42;
const MAX_SPEED = 20;

export function checkSubtitles(cues) {
  const checks = [];
  let previousEnd = 0;
  cues.forEach((cue, position) => {
    const name = `Subtitle ${position + 1}`;
    const rows = cue.text ? cue.text.split('\n') : [];
    if (cue.end <= cue.start) checks.push(error(`${name} ends before it starts.`));
    else if ((count(cue.text) * 1000) / (cue.end - cue.start) > MAX_SPEED) checks.push(warning(`${name} is too fast to read.`));
    if (cue.start < previousEnd) checks.push(warning(`${name} starts before the previous one ends.`));
    if (!rows.length) checks.push(warning(`${name} has no text.`));
    if (rows.length > MAX_LINES) checks.push(warning(`${name} has ${rows.length} lines.`));
    if (rows.some((row) => count(row) > MAX_LINE)) checks.push(warning(`${name} has a line longer than ${MAX_LINE} characters.`));
    previousEnd = Math.max(previousEnd, cue.end);
  });
  return orOk(checks, 'These subtitles are easy to read.');
}

export default {
  id: 'srt-check',
  name: 'Subtitle checker',
  group: 'Subtitles',
  intro: 'Finds subtitles that overlap, are too long or go by too fast: 2 lines, 42 characters per line, 20 characters per second.',
  fields: [{ id: 'text', label: 'SRT or WebVTT subtitles', type: 'textarea', rows: 12, value: SAMPLE }],
  run({ text }) {
    const cues = parseSubtitles(text);
    return { rows: [['Subtitles', String(cues.length)]], checks: checkSubtitles(cues) };
  },
};

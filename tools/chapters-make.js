import { lines } from './result.js';
import { checkChapters } from './chapters-check.js';
import { formatTime, parseTime } from './time.js';

/** Reads "title, length" lines. The title may contain commas. */
export function makeChapters(text) {
  let start = 0;
  return lines(text).map((line) => {
    const comma = line.lastIndexOf(',');
    if (comma < 1) throw new Error(`"${line}" needs a title, a comma and a length.`);
    const chapter = { start, title: line.slice(0, comma).trim() };
    start += parseTime(line.slice(comma + 1));
    return chapter;
  });
}

export default {
  id: 'chapters-make',
  name: 'Chapter maker',
  group: 'Title and description',
  intro: 'Turns the clips on your timeline into chapters. Write the length of each clip, and the start times are added up.',
  fields: [
    {
      id: 'text',
      label: 'One clip per line: title, length',
      type: 'textarea',
      value: 'Intro, 0:15\nThe diaphragm, 0:55\nThe coil and the magnet, 1:20\nFrom voltage to recording, 1:10',
    },
  ],
  run({ text }) {
    const chapters = makeChapters(text);
    return {
      checks: checkChapters(chapters),
      output: chapters.map(({ start, title }) => `${formatTime(start)} ${title}`).join('\n'),
    };
  },
};

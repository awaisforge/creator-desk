import { error, orOk } from './result.js';
import { formatTime, parseTime } from './time.js';

const MIN_CHAPTERS = 3;
const MIN_SECONDS = 10;
const LINE = /^[\s\-*•([]*((?:\d+:)?\d{1,2}:\d{2})[)\]]?[\s\-–—:|.]*(.*)$/;

/** Returns the lines that start with a time. */
export function parseChapters(text) {
  return text.split(/\r?\n/).flatMap((line) => {
    const match = LINE.exec(line);
    if (!match) return [];
    try {
      return [{ start: parseTime(match[1]), title: match[2].trim() }];
    } catch {
      return [];
    }
  });
}

export function checkChapters(chapters) {
  if (!chapters.length) return [error('No line starts with a time such as 00:00.')];
  const checks = [];
  if (chapters[0].start !== 0) checks.push(error('The first chapter must start at 00:00.'));
  if (chapters.length < MIN_CHAPTERS) checks.push(error(`There are ${chapters.length} chapters. YouTube needs at least ${MIN_CHAPTERS}.`));
  chapters.forEach((chapter, position) => {
    const time = formatTime(chapter.start);
    const next = chapters[position + 1];
    if (!chapter.title) checks.push(error(`The chapter at ${time} has no title.`));
    if (!next) return;
    const length = next.start - chapter.start;
    if (length <= 0) checks.push(error(`${formatTime(next.start)} is listed after ${time}, but is not later.`));
    else if (length < MIN_SECONDS) checks.push(error(`The chapter at ${time} lasts ${length} s. The minimum is ${MIN_SECONDS} s.`));
  });
  return orOk(checks, 'YouTube can show these chapters.');
}

export default {
  id: 'chapters-check',
  name: 'Chapter checker',
  group: 'Title and description',
  intro: 'Finds the reasons why YouTube would not show your chapters.',
  fields: [
    {
      id: 'text',
      label: 'Description with chapters',
      type: 'textarea',
      value: '00:00 Intro\n00:15 The diaphragm\n01:10 The coil and the magnet\n02:30 From voltage to recording',
    },
  ],
  run({ text }) {
    const chapters = parseChapters(text);
    return { rows: [['Chapters found', String(chapters.length)]], checks: checkChapters(chapters) };
  },
};

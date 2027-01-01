import { count, lines } from './result.js';
import { checkTitle } from './title.js';

const START = 50;

/** The part that is left when a title is cut after whole words. */
export function opening(title) {
  if (count(title) <= START) return title;
  const cut = [...title].slice(0, START + 1).join('');
  return `${cut.includes(' ') ? cut.slice(0, cut.lastIndexOf(' ')) : cut.slice(0, -1)}…`;
}

export default {
  id: 'title-compare',
  name: 'Title comparison',
  group: 'Title and description',
  intro: 'Small screens cut long titles. See what is left of each idea after about 50 characters.',
  fields: [
    {
      id: 'titles',
      label: 'One title per line',
      type: 'textarea',
      rows: 6,
      value: 'How a microphone works\nThe tiny generator inside every microphone that turns your voice into electricity',
    },
  ],
  run({ titles }) {
    const ideas = lines(titles);
    if (!ideas.length) throw new Error('Write at least one title.');
    return {
      rows: ideas.map((title) => [`${count(title)} characters`, opening(title)]),
      checks: ideas.flatMap((title) =>
        checkTitle(title).filter((check) => check.level !== 'ok').map((check) => ({ ...check, text: `${opening(title)} ${check.text}` })),
      ),
    };
  },
};

import { parseTime } from './time.js';
import { LINK_FIELD, videoId } from './video-id.js';

export function shortLink(link, start) {
  const seconds = Math.floor(parseTime(start || '0'));
  return `https://youtu.be/${videoId(link)}${seconds ? `?t=${seconds}` : ''}`;
}

export default {
  id: 'link-time',
  name: 'Short link',
  group: 'Links',
  intro: 'Makes a short link without tracking codes. It can start at any moment of the video.',
  fields: [LINK_FIELD, { id: 'start', label: 'Start at', value: '0:05' }],
  run: ({ link, start }) => ({ output: shortLink(link, start) }),
};

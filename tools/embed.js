import { parseTime } from './time.js';
import { LINK_FIELD, videoId } from './video-id.js';

export function embedCode({ link, title, start, end }) {
  const query = new URLSearchParams();
  const from = Math.floor(parseTime(start || '0'));
  const to = Math.floor(parseTime(end || '0'));
  if (to && to <= from) throw new Error('The end must be after the start.');
  if (from) query.set('start', from);
  if (to) query.set('end', to);
  const src = `https://www.youtube-nocookie.com/embed/${videoId(link)}${query.size ? `?${query}` : ''}`;
  const safeTitle = title.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
  return `<iframe
  src="${src.replaceAll('&', '&amp;')}"
  title="${safeTitle}"
  style="width: 100%; aspect-ratio: 16 / 9; border: 0"
  loading="lazy"
  allow="encrypted-media; picture-in-picture; web-share"
  referrerpolicy="strict-origin-when-cross-origin"
  allowfullscreen></iframe>`;
}

export default {
  id: 'embed',
  name: 'Embed code',
  group: 'Links',
  intro: 'Makes embed code that fits any screen, loads only when needed and uses the privacy-enhanced player.',
  fields: [
    LINK_FIELD,
    { id: 'title', label: 'Title for screen readers', value: 'Me at the zoo' },
    { id: 'start', label: 'Start at (optional)', value: '' },
    { id: 'end', label: 'Stop at (optional)', value: '' },
  ],
  run: (values) => ({ output: embedCode(values) }),
};

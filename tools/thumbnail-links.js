import { LINK_FIELD, videoId } from './video-id.js';

const SIZES = [
  ['maxresdefault', '1280 × 720, when available'],
  ['sddefault', '640 × 480'],
  ['hqdefault', '480 × 360'],
  ['mqdefault', '320 × 180'],
  ['default', '120 × 90'],
];

export const thumbnailLinks = (link) => {
  const id = videoId(link);
  return SIZES.map(([name, size]) => ({ text: size, href: `https://i.ytimg.com/vi/${id}/${name}.jpg` }));
};

export default {
  id: 'thumbnail-links',
  name: 'Thumbnail links',
  group: 'Links',
  intro: 'Lists every size of a video\'s thumbnail. Ask the owner before you reuse the thumbnail of someone else.',
  fields: [LINK_FIELD],
  run: ({ link }) => ({ links: thumbnailLinks(link) }),
};

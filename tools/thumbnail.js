import { error, format, orOk, warning } from './result.js';

const MAX_BYTES = 50 * 1024 * 1024;
const MIN_SIDE = 640;

export function checkThumbnail({ size, width, height }) {
  const checks = [];
  const long = Math.max(width, height);
  const short = Math.min(width, height);
  if (size > MAX_BYTES) checks.push(error('The file is larger than 50 MB.'));
  if (long < MIN_SIDE) checks.push(error(`The long side is ${long} pixels. It needs ${MIN_SIDE}.`));
  if (Math.abs(long / short - 16 / 9) > 0.02) checks.push(warning('The image is not 16:9 or 9:16, so YouTube will crop it or add bars.'));
  return orOk(checks, 'This thumbnail has a good size and shape.');
}

export default {
  id: 'thumbnail',
  name: 'Thumbnail checker',
  group: 'Video and images',
  intro: 'Checks an image before you upload it. The image is not sent anywhere.',
  fields: [{ id: 'image', label: 'Thumbnail', type: 'image' }],
  run({ image }) {
    if (!image) return { checks: [warning('Choose an image to check.')] };
    return {
      rows: [['Size', `${image.width} × ${image.height} pixels`], ['File', `${format(image.size / 1024)} KB`]],
      checks: checkThumbnail(image),
    };
  },
};

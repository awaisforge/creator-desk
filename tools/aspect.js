import { number } from './result.js';

const divisor = (a, b) => (b ? divisor(b, a % b) : a);

export function aspectRatio(width, height) {
  const shared = divisor(width, height);
  return `${width / shared}:${height / shared}`;
}

/** The largest 16:9 and 9:16 areas that fit in the picture, in even pixels as encoders need. */
export function crop(width, height, ratio) {
  const even = (size) => Math.floor(size / 2 + 1e-9) * 2;
  return width / height > ratio ? [even(height * ratio), even(height)] : [even(width), even(width / ratio)];
}

export default {
  id: 'aspect',
  name: 'Aspect ratio',
  group: 'Video and images',
  intro: 'Shows the shape of a video and the largest crop for a normal video or a Short.',
  fields: [
    { id: 'width', label: 'Width in pixels', type: 'number', value: '3840' },
    { id: 'height', label: 'Height in pixels', type: 'number', value: '2160' },
  ],
  run(values) {
    const width = Math.round(number(values.width, 'Width', { min: 2 }));
    const height = Math.round(number(values.height, 'Height', { min: 2 }));
    return {
      rows: [
        ['Aspect ratio', aspectRatio(width, height)],
        ['Crop for 16:9', crop(width, height, 16 / 9).join(' × ')],
        ['Crop for 9:16', crop(width, height, 9 / 16).join(' × ')],
      ],
    };
  },
};

import { error, format, orOk } from './result.js';
import { parseTime } from './time.js';

/** YouTube's recommended SDR bitrates in Mbps: [24 to 30 fps, 48 to 60 fps]. Ranges use the higher value. */
export const BITRATES = {
  '2160p (4K)': [45, 68],
  '1440p (2K)': [16, 24],
  '1080p': [8, 12],
  '720p': [5, 7.5],
  '480p': [2.5, 4],
  '360p': [1, 1.5],
};
const AUDIO = 0.384;
const MAX_SECONDS = 12 * 3600;
const MAX_GB = 256;

export const gigabytes = (mbps, seconds) => ((mbps + AUDIO) * seconds) / 8 / 1000;

export default {
  id: 'file-size',
  name: 'Export size',
  group: 'Video and images',
  intro: 'Shows the bitrate YouTube recommends for an export, and how large the file will be.',
  fields: [
    { id: 'quality', label: 'Resolution', type: 'select', options: Object.keys(BITRATES), value: '1080p' },
    { id: 'rate', label: 'Frames per second', type: 'select', options: ['24 to 30', '48 to 60'], value: '24 to 30' },
    { id: 'length', label: 'Length', value: '10:00' },
  ],
  run({ quality, rate, length }) {
    const seconds = parseTime(length);
    const mbps = BITRATES[quality][rate === '24 to 30' ? 0 : 1];
    const size = gigabytes(mbps, seconds);
    const checks = [];
    if (seconds > MAX_SECONDS) checks.push(error('YouTube accepts 12 hours at most.'));
    if (size > MAX_GB) checks.push(error(`YouTube accepts ${MAX_GB} GB at most.`));
    return {
      rows: [
        ['Video bitrate', `${mbps} Mbps`],
        ['Audio bitrate', '384 kbps (stereo)'],
        ['File size', size < 1 ? `about ${format(size * 1000)} MB` : `about ${format(size, 1)} GB`],
      ],
      checks: orOk(checks, 'This is within the upload limits.'),
    };
  },
};

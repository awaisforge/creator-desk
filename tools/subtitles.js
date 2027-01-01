const TIME = String.raw`(?:(\d+):)?(\d{2}):(\d{2})[,.](\d{3})`;
const TIMING = new RegExp(`^${TIME}\\s*-->\\s*${TIME}(?:\\s.*)?$`);

const toMs = ([hours = 0, minutes, seconds, ms]) => ((Number(hours) * 60 + Number(minutes)) * 60 + Number(seconds)) * 1000 + Number(ms);

/** Reads SRT or WebVTT. Times are in milliseconds. */
export function parseSubtitles(text) {
  const cues = [];
  for (const block of text.replace(/^\uFEFF/, '').replaceAll('\r\n', '\n').split(/\n\s*\n/)) {
    const rows = block.trim().split('\n').map((row) => row.trim());
    if (!rows[0] || /^(WEBVTT|NOTE|STYLE|REGION)\b/.test(rows[0])) continue;
    const match = TIMING.exec(rows[0]) ?? TIMING.exec(rows[1] ?? '');
    if (!match) throw new Error(`Subtitle ${cues.length + 1} has no valid timing line.`);
    const first = TIMING.test(rows[0]) ? 1 : 2;
    cues.push({ start: toMs(match.slice(1, 5)), end: toMs(match.slice(5, 9)), text: rows.slice(first).join('\n') });
  }
  if (!cues.length) throw new Error('There are no subtitles in this text.');
  return cues;
}

const pad = (number, length = 2) => String(number).padStart(length, '0');

export function formatMs(total, separator = ',') {
  const seconds = Math.floor(total / 1000);
  const clock = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60].map((part) => pad(part)).join(':');
  return `${clock}${separator}${pad(total % 1000, 3)}`;
}

export const formatSrt = (cues) =>
  cues.map(({ start, end, text }, position) => `${position + 1}\n${formatMs(start)} --> ${formatMs(end)}\n${text}\n`).join('\n');

export const formatVtt = (cues) =>
  ['WEBVTT\n', ...cues.map(({ start, end, text }) => `${formatMs(start, '.')} --> ${formatMs(end, '.')}\n${text}\n`)].join('\n');

/** The example that the subtitle tools start with. */
export const SAMPLE = `1
00:00:00,000 --> 00:00:02,500
A microphone is a tiny generator.

2
00:00:02,500 --> 00:00:06,000
Your voice moves a thin sheet
called the diaphragm.
`;

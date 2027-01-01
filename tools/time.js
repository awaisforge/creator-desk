/** Reads "90", "1:30" or "1:02:03" as seconds. */
export function parseTime(text) {
  const match = /^(?:(?:(\d+):)?(\d{1,2}):)?(\d+(?:\.\d+)?)$/.exec(text.trim());
  const [hours, minutes, seconds] = (match ?? []).slice(1).map((part) => Number(part ?? 0));
  const hasColon = text.includes(':');
  if (!match || (hasColon && seconds >= 60) || (match[1] !== undefined && minutes >= 60)) {
    throw new Error(`"${text.trim()}" is not a time such as 1:30.`);
  }
  return hours * 3600 + minutes * 60 + seconds;
}

const pad = (number) => String(number).padStart(2, '0');

/** Writes whole seconds as 01:30, or 1:02:03 from one hour on. */
export function formatTime(total) {
  const seconds = Math.round(total);
  const hours = Math.floor(seconds / 3600);
  const rest = `${pad(Math.floor((seconds % 3600) / 60))}:${pad(seconds % 60)}`;
  return hours ? `${hours}:${rest}` : rest;
}

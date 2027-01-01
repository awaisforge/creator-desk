const ZONES = [
  'Asia/Karachi', 'Asia/Kolkata', 'Asia/Dhaka', 'Asia/Dubai', 'Asia/Riyadh', 'Europe/London', 'Europe/Berlin',
  'America/New_York', 'America/Chicago', 'America/Los_Angeles', 'Asia/Tokyo', 'Australia/Sydney',
];

/** Minutes that a zone is ahead of UTC at a moment. */
function offset(zone, moment) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric',
  }).formatToParts(moment);
  const get = (type) => Number(parts.find((part) => part.type === type).value);
  return (Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute')) - moment) / 60_000;
}

/** Turns a local time in a zone into a moment. The second pass handles days when the clock changes. */
export function toMoment(local, zone) {
  const utc = Date.parse(`${local}Z`);
  if (Number.isNaN(utc)) throw new Error('Choose a date and time.');
  const guess = utc - offset(zone, utc) * 60_000;
  return utc - offset(zone, guess) * 60_000;
}

const show = (moment, timeZone) =>
  new Date(moment).toLocaleString('en-GB', { timeZone, weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

const city = (zone) => zone.split('/')[1].replace('_', ' ');

export default {
  id: 'timezone',
  name: 'Publish time converter',
  group: 'Planning',
  intro: 'Shows what time it is for your viewers when a video goes live.',
  fields: [
    { id: 'time', label: 'Publish time', type: 'datetime-local', value: '2027-01-15T18:00' },
    { id: 'zone', label: 'Your time zone', type: 'select', options: ZONES, value: 'Asia/Karachi' },
  ],
  run({ time, zone }) {
    const moment = toMoment(time, zone);
    return { rows: ZONES.filter((other) => other !== zone).map((other) => [city(other), show(moment, other)]) };
  },
};

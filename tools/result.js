/** Messages a tool can show. */
export const ok = (text) => ({ level: 'ok', text });
export const warning = (text) => ({ level: 'warning', text });
export const error = (text) => ({ level: 'error', text });

/** Shows one good message when no problem was found. */
export const orOk = (checks, text) => (checks.length ? checks : [ok(text)]);

/** Counts characters the way people do, so an emoji such as 🎬 is one. */
export const count = (text) => [...text].length;

export const lines = (text) => text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);

export const format = (number, digits = 0) =>
  number.toLocaleString('en-US', { maximumFractionDigits: digits });

/** Reads a number from a field, or explains what is wrong with it. */
export function number(value, name, { min = 0, max = Infinity } = {}) {
  const result = Number(String(value).replaceAll(',', '').trim() || NaN);
  if (Number.isNaN(result)) throw new Error(`${name} must be a number.`);
  if (result < min) throw new Error(`${name} must be ${format(min, 2)} or more.`);
  if (result > max) throw new Error(`${name} must be ${format(max, 2)} or less.`);
  return result;
}

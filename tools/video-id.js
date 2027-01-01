const ID = /^[\w-]{11}$/;
const HOSTS = /^(www\.|m\.|music\.)?(youtube\.com|youtube-nocookie\.com|youtu\.be)$/;

/** Accepts watch, Shorts, live, embed and youtu.be links, or the ID itself. */
export function videoId(text) {
  const value = text.trim();
  if (ID.test(value)) return value;
  let url;
  try {
    url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
  } catch {
    throw new Error('This is not a link.');
  }
  if (!HOSTS.test(url.hostname)) throw new Error('This is not a YouTube link.');
  const parts = url.pathname.split('/').filter(Boolean);
  const id = url.hostname === 'youtu.be' ? parts[0] : (url.searchParams.get('v') ?? (/^(shorts|live|embed|v)$/.test(parts[0]) ? parts[1] : ''));
  if (!ID.test(id ?? '')) throw new Error('This link has no video in it.');
  return id;
}

export const LINK_FIELD = { id: 'link', label: 'Video link or ID', value: 'https://www.youtube.com/watch?v=jNQXAC9IVRw' };

const PLAYGROUND_PATH = '/playground';
const SOURCE_PARAM = 'source';

const toBase64Url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

const fromBase64Url = (value: string) => {
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, '='));
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
};

export const encodeSource = (source: string): string =>
  toBase64Url(new TextEncoder().encode(source));

export const decodeSource = (value: string | null): string | null => {
  if (!value) {
    return null;
  }
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(fromBase64Url(value));
  } catch {
    return null;
  }
};

export const getPlaygroundUrl = (source: string): string =>
  `${PLAYGROUND_PATH}?${SOURCE_PARAM}=${encodeSource(source)}`;

export const PLAYGROUND_SOURCE_PARAM = SOURCE_PARAM;

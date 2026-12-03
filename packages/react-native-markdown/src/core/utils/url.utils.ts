import {
  DELETE_CHAR_CODE,
  MAX_CONTROL_CHAR_CODE,
  SAFE_URL_PROTOCOLS,
  URL_PROTOCOL_PATTERN,
} from '@/core/constants/parser.constants';

const isPrintable = (char: string) => {
  const code = char.charCodeAt(0);
  return code > MAX_CONTROL_CHAR_CODE && code !== DELETE_CHAR_CODE;
};

export const stripInvisibleChars = (url: string): string => [...url].filter(isPrintable).join('');

export const getUrlProtocol = (url: string): string | null => {
  const match = stripInvisibleChars(url).match(URL_PROTOCOL_PATTERN);
  return match?.[1]?.toLowerCase() ?? null;
};

export const isSafeUrl = (url: string): boolean => {
  const protocol = getUrlProtocol(url);
  return protocol === null || SAFE_URL_PROTOCOLS.has(protocol);
};

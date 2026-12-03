import {
  ENTITY_PATTERN,
  MAX_CODE_POINT,
  NAMED_ENTITIES,
} from '@/core/constants/entities.constants';

const decodeNumericEntity = (body: string): string | null => {
  const isHex = body[1] === 'x' || body[1] === 'X';
  const codePoint = Number.parseInt(body.slice(isHex ? 2 : 1), isHex ? 16 : 10);
  if (Number.isNaN(codePoint) || codePoint === 0 || codePoint > MAX_CODE_POINT) {
    return null;
  }
  return String.fromCodePoint(codePoint);
};

const decodeEntity = (match: string, body: string): string => {
  const decoded = body.startsWith('#') ? decodeNumericEntity(body) : NAMED_ENTITIES[body];
  return decoded ?? match;
};

export const decodeHtmlEntities = (text: string): string =>
  text.includes('&') ? text.replace(ENTITY_PATTERN, decodeEntity) : text;

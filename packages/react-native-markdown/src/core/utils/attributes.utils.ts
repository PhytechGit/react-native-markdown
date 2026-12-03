import { ATTRIBUTE_BOOLEAN_VALUE, ATTRIBUTE_KEY_PATTERN } from '@/core/constants/parser.constants';

interface ScanResult {
  value: string;
  end: number;
}

const isWhitespace = (char: string | undefined) => char !== undefined && /\s/.test(char);

const skipWhitespace = (input: string, index: number) => {
  let cursor = index;
  while (isWhitespace(input[cursor])) {
    cursor += 1;
  }
  return cursor;
};

export const scanQuoted = (input: string, start: number): ScanResult => {
  const quote = input[start];
  let cursor = start + 1;
  let value = '';
  while (cursor < input.length && input[cursor] !== quote) {
    if (input[cursor] === '\\' && input[cursor + 1] === quote) {
      cursor += 1;
    }
    value += input[cursor];
    cursor += 1;
  }
  return { value, end: cursor + 1 };
};

export const scanBalanced = (input: string, start: number): ScanResult => {
  let depth = 0;
  let cursor = start;
  while (cursor < input.length) {
    const char = input[cursor];
    if (char === '"' || char === "'" || char === '`') {
      cursor = scanQuoted(input, cursor).end;
      continue;
    }
    if (char === '{') {
      depth += 1;
    } else if (char === '}') {
      depth -= 1;
      if (depth === 0) {
        return { value: input.slice(start + 1, cursor).trim(), end: cursor + 1 };
      }
    }
    cursor += 1;
  }
  return { value: input.slice(start + 1).trim(), end: input.length };
};

const scanUnquoted = (input: string, start: number): ScanResult => {
  let cursor = start;
  while (cursor < input.length && !isWhitespace(input[cursor])) {
    cursor += 1;
  }
  return { value: input.slice(start, cursor), end: cursor };
};

const scanValue = (input: string, start: number): ScanResult => {
  const char = input[start];
  if (char === '"' || char === "'") {
    return scanQuoted(input, start);
  }
  if (char === '{') {
    return scanBalanced(input, start);
  }
  return scanUnquoted(input, start);
};

const scanKey = (input: string, start: number): ScanResult => {
  let cursor = start;
  while (cursor < input.length && ATTRIBUTE_KEY_PATTERN.test(input[cursor] ?? '')) {
    cursor += 1;
  }
  return { value: input.slice(start, cursor), end: cursor };
};

const assignShorthand = (attributes: Record<string, string>, key: string) => {
  if (key.startsWith('#')) {
    attributes.id = key.slice(1);
    return;
  }
  const className = key.slice(1);
  attributes.class = attributes.class ? `${attributes.class} ${className}` : className;
};

const isShorthand = (key: string) => key.length > 1 && (key.startsWith('#') || key.startsWith('.'));

export const unwrapBraces = (input: string): string => {
  const trimmed = input.trim();
  return trimmed.startsWith('{') && trimmed.endsWith('}') ? trimmed.slice(1, -1) : trimmed;
};

export const parseAttributes = (input: string): Record<string, string> => {
  const attributes: Record<string, string> = {};
  let cursor = skipWhitespace(input, 0);
  while (cursor < input.length) {
    const key = scanKey(input, cursor);
    if (!key.value) {
      cursor += 1;
      cursor = skipWhitespace(input, cursor);
      continue;
    }
    cursor = skipWhitespace(input, key.end);
    if (isShorthand(key.value)) {
      assignShorthand(attributes, key.value);
    } else if (input[cursor] === '=') {
      const value = scanValue(input, skipWhitespace(input, cursor + 1));
      attributes[key.value] = value.value;
      cursor = value.end;
    } else {
      attributes[key.value] = ATTRIBUTE_BOOLEAN_VALUE;
    }
    cursor = skipWhitespace(input, cursor);
  }
  return attributes;
};

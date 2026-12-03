import {
  ALIGNMENT_CHAR,
  ATOMIC_MATH_PATTERN,
  CLOSING_BRACKET_SPACE_PATTERN,
  COMMAND_NAME_PATTERN,
  LATEX_ACCENTS,
  LATEX_BLACKBOARD,
  LATEX_FRACTIONS,
  LATEX_FUNCTIONS,
  LATEX_IGNORED_COMMANDS,
  LATEX_SPACES,
  LATEX_SYMBOLS,
  LATEX_TEXT_COMMANDS,
  MULTIPLE_SPACES_PATTERN,
  OPENING_BRACKET_SPACE_PATTERN,
  SQRT,
  SUBSCRIPTS,
  SUPERSCRIPTS,
} from '@/core/constants/latex.constants';

interface Cursor {
  readonly input: string;
  index: number;
}

const mapEvery = (text: string, map: Readonly<Record<string, string>>): string | null => {
  let result = '';
  for (const char of text) {
    const mapped = map[char];
    if (mapped === undefined) {
      return null;
    }
    result += mapped;
  }
  return result;
};

export const toSuperscript = (text: string) => mapEvery(text, SUPERSCRIPTS);

export const toSubscript = (text: string) => mapEvery(text, SUBSCRIPTS);

const wrapIfComplex = (text: string) =>
  !text || ATOMIC_MATH_PATTERN.test(text) ? text : `(${text})`;

const applyScript = (argument: string, marker: string): string => {
  const mapped = marker === '^' ? toSuperscript(argument) : toSubscript(argument);
  return mapped ?? `${marker}${wrapIfComplex(argument)}`;
};

const skipSpaces = (cursor: Cursor) => {
  while (cursor.input[cursor.index] === ' ') {
    cursor.index += 1;
  }
};

const readCommandName = (cursor: Cursor): string => {
  cursor.index += 1;
  const start = cursor.index;
  if (!COMMAND_NAME_PATTERN.test(cursor.input[start] ?? '')) {
    cursor.index += 1;
    return cursor.input[start] ?? '';
  }
  while (COMMAND_NAME_PATTERN.test(cursor.input[cursor.index] ?? '')) {
    cursor.index += 1;
  }
  return cursor.input.slice(start, cursor.index);
};

const readOptional = (cursor: Cursor): string | null => {
  if (cursor.input[cursor.index] !== '[') {
    return null;
  }
  const end = cursor.input.indexOf(']', cursor.index);
  const closing = end === -1 ? cursor.input.length : end;
  const value = convertLatex(cursor.input.slice(cursor.index + 1, closing));
  cursor.index = closing + 1;
  return value;
};

const readCommand = (cursor: Cursor): string => {
  const name = readCommandName(cursor);
  if (LATEX_FRACTIONS.has(name)) {
    const numerator = readArgument(cursor);
    const denominator = readArgument(cursor);
    return `${wrapIfComplex(numerator)}/${wrapIfComplex(denominator)}`;
  }
  if (name === 'sqrt') {
    const degree = readOptional(cursor);
    const radicand = wrapIfComplex(readArgument(cursor));
    return `${degree ? (toSuperscript(degree) ?? degree) : ''}${SQRT}${radicand}`;
  }
  if (name === 'binom') {
    return `C(${readArgument(cursor)}, ${readArgument(cursor)})`;
  }
  if (name === 'mathbb') {
    return mapEvery(readArgument(cursor), LATEX_BLACKBOARD) ?? '';
  }
  if (LATEX_TEXT_COMMANDS.has(name)) {
    return readArgument(cursor);
  }
  const accent = LATEX_ACCENTS[name];
  if (accent) {
    return `${readArgument(cursor)}${accent}`;
  }
  if (name === 'begin' || name === 'end') {
    readArgument(cursor);
    return '';
  }
  if (LATEX_IGNORED_COMMANDS.has(name)) {
    return '';
  }
  return (
    LATEX_SPACES[name] ?? LATEX_SYMBOLS[name] ?? (LATEX_FUNCTIONS.has(name) ? `${name} ` : name)
  );
};

const readGroup = (cursor: Cursor): string => {
  cursor.index += 1;
  const content = readSequence(cursor, '}');
  cursor.index += 1;
  return content;
};

const readArgument = (cursor: Cursor): string => {
  skipSpaces(cursor);
  const char = cursor.input[cursor.index];
  if (char === '{') {
    return readGroup(cursor);
  }
  if (char === '\\') {
    return readCommand(cursor);
  }
  cursor.index += 1;
  return char ?? '';
};

const readSequence = (cursor: Cursor, stopChar?: string): string => {
  let output = '';
  while (cursor.index < cursor.input.length) {
    const char = cursor.input[cursor.index] ?? '';
    if (char === stopChar) {
      break;
    }
    if (char === '{') {
      output += readGroup(cursor);
    } else if (char === '^' || char === '_') {
      cursor.index += 1;
      output += applyScript(readArgument(cursor), char);
    } else if (char === '\\') {
      output += readCommand(cursor);
    } else {
      output += char === '~' || char === ALIGNMENT_CHAR ? ' ' : char === '}' ? '' : char;
      cursor.index += 1;
    }
  }
  return output;
};

export const convertLatex = (input: string): string =>
  readSequence({ input, index: 0 })
    .replace(MULTIPLE_SPACES_PATTERN, ' ')
    .replace(OPENING_BRACKET_SPACE_PATTERN, '$1')
    .replace(CLOSING_BRACKET_SPACE_PATTERN, '$1')
    .trim();

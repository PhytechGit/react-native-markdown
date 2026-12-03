export const FENCE_LINE_PATTERN = /^ {0,3}(`{3,}|~{3,})(.*)$/;

export const PENDING_FENCE_LINE_PATTERN = /^ {0,3}(`+|~+)[ \t]*$/;

export const PENDING_LIST_NUMBER_PATTERN = /^[ \t]*\d{1,9}$/;

export const BLANK_LINE_PATTERN = /\n[ \t]*\n/g;

export const LINE_ENDING_PATTERN = /\r\n?/g;

export const TABLE_ROW_PATTERN = /^\s*\|/;

export const TABLE_SEPARATOR_PATTERN = /^\s*\|?(?:\s*:?-+:?\s*\|)*\s*:?-+:?\s*\|?\s*$/;

export const INCOMPLETE_LINK_URL_PATTERN = /(!?)\[([^\]\n]*)\]\([^)\n]*$/;

export const INCOMPLETE_LINK_TEXT_PATTERN = /(!?)\[([^\]\n]*)$/;

export const FOOTNOTE_LABEL_PREFIX = '^';

export const TABLE_EDGE_PIPES_PATTERN = /^\||\|$/g;

export const TRAILING_WHITESPACE_PATTERN = /\s*$/;

export const WHITESPACE_CHAR_PATTERN = /\s/;

export const WORD_CHAR_PATTERN = /[\p{L}\p{N}]/u;

export const EMPHASIS_MARKERS: readonly string[] = ['**', '__', '~~', '*', '_'];

export const UNDERSCORE = '_';

export const LIST_BULLET_CHAR = '*';

export const ESCAPE_CHAR = '\\';

export const BACKTICK = '`';

export const LINK_DESTINATION_OPENER = '](';

export const LINK_DESTINATION_CLOSER = ')';

export const TAG_OPEN_PATTERN = /<\/?[A-Za-z]/y;

export const TAG_CLOSER = '>';

export const BARE_URL_PATTERN = /(?:https?:\/\/|www\.)\S*/iy;

export const URL_TRAILING_PUNCTUATION_PATTERN = /[?!.,:*_~]+$/;

export const URL_BOUNDARY_PATTERN = /[\s(<]/;

export const RAW_LINE_PATTERNS: readonly RegExp[] = [
  / {0,3}:{2,3}[A-Za-z][^\n]*/y,
  / {0,3}([-*_])(?:[ \t]*\1){2,}[ \t]*(?=\n|$)/y,
];

export const MATH_START_CHARS: ReadonlySet<string> = new Set(['$', '\\']);

export const LINE_START_ANCHOR = '^';

export const STICKY_FLAG = 'y';

export const LINK_DEFINITION_TOKEN_TYPE = 'def';

export const SPACE_TOKEN_TYPE = 'space';

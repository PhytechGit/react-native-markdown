export const DEFAULT_LIST_START = 1;

export const SAFE_URL_PROTOCOLS: ReadonlySet<string> = new Set([
  'http:',
  'https:',
  'mailto:',
  'tel:',
  'sms:',
]);

export const URL_PROTOCOL_PATTERN = /^([a-z][a-z0-9+.-]*:)/i;

export const MAX_CONTROL_CHAR_CODE = 0x20;

export const DELETE_CHAR_CODE = 0x7f;

export const OPENING_FENCE_PATTERN = /^ {0,3}(`{3,}|~{3,})/;

export const SLUG_STRIP_PATTERN = /[ -⁯⸀-⹿\\'!"#$%&()*+,./:;<=>?@[\]^`{|}~]/g;

export const WHITESPACE_PATTERN = /\s+/g;

export const SOFT_BREAK_PATTERN = /\n/g;

export const DIRECTIVE_EXTENSION_NAME = 'directive';

export const COMPONENT_TAG_EXTENSION_NAME = 'componentTag';

export const DIRECTIVE_START_PATTERN = /(\n) {0,3}:{2,3}[A-Za-z]/;

export const DIRECTIVE_CONTAINER_OPEN_PATTERN =
  /^ {0,3}:::([A-Za-z][\w-]*)[ \t]*(\{[^\n]*\})?[ \t]*(?:\n|$)/;

export const DIRECTIVE_LEAF_PATTERN = /^ {0,3}::([A-Za-z][\w-]*)[ \t]*(\{[^\n]*\})?[ \t]*(?:\n+|$)/;

export const DIRECTIVE_FENCE_LINE_PATTERN = /^ {0,3}:::(?:([A-Za-z][\w-]*)[^\n]*|[ \t]*)$/gm;

export const COMPONENT_TAG_START_PATTERN = /(\n) {0,3}<[A-Z]/;

export const OPEN_TAG_NAME_END_PATTERN = /(?=[\s/>])/;

export const COMPONENT_TAG_NAME_PATTERN = /^ {0,3}<([A-Z][A-Za-z0-9]*)/;

export const PARAGRAPH_BREAK = '\n\n';

export const TRAILING_NEWLINES_PATTERN = /^\n+/;

export const ATTRIBUTE_KEY_PATTERN = /[\w:.#-]/;

export const ATTRIBUTE_BOOLEAN_VALUE = 'true';

export const PARSER_CACHE_LIMIT = 16;

export const HTML_TAG_PATTERN = /<\/?[A-Za-z][^>]*>|<!--[\s\S]*?-->/g;

export const HTML_BREAK_TAG_PATTERN = /^<br\s*\/?>$/i;

export const FOOTNOTE_DEFINITION_EXTENSION_NAME = 'footnoteDefinition';

export const FOOTNOTE_REFERENCE_EXTENSION_NAME = 'footnoteReference';

export const MATH_BLOCK_EXTENSION_NAME = 'mathBlock';

export const INLINE_MATH_EXTENSION_NAME = 'inlineMath';

export const FOOTNOTE_DEFINITION_START_PATTERN = /(\n) {0,3}\[\^/;

export const FOOTNOTE_DEFINITION_PATTERN =
  /^ {0,3}\[\^([^\]\s]+)\]:[ \t]*([^\n]*(?:\n(?: {2,}|\t)[^\n]*)*)(?:\n+|$)/;

export const FOOTNOTE_CONTINUATION_INDENT_PATTERN = /\n(?: {2,4}|\t)/g;

export const FOOTNOTE_REFERENCE_MARKER = '[^';

export const FOOTNOTE_REFERENCE_PATTERN = /^\[\^([^\]\s]+)\](?!:)/;

export const MATH_BLOCK_START_PATTERN = /(\n) {0,3}(?:\$\$|\\\[)/;

export const MATH_BLOCK_DOLLAR_PATTERN = /^ {0,3}\$\$([\s\S]*?)(\$\$[ \t]*(?:\n+|$)|$)/;

export const MATH_BLOCK_BRACKET_PATTERN = /^ {0,3}\\\[([\s\S]*?)(\\\][ \t]*(?:\n+|$)|$)/;

export const INLINE_MATH_START_CHARS: readonly string[] = ['$', '\\('];

export const INLINE_MATH_PATTERNS: readonly RegExp[] = [
  /^\$\$([^$\n]+?)\$\$/,
  /^\$(?!\$)([^\s$](?:[^$\n]*?[^\s$\\])?)\$(?![\d$])/,
  /^\\\(([\s\S]+?)\\\)/,
];

export const STRIKETHROUGH_MARKER = '~~';

// A one-line link or image label with no nested brackets.
export const LINK_LABEL_PATTERN = /\[(?:\\.|[^[\]\\\n])*(?=\]\()/g;

// An escaped character, a closed code span, or a backtick that nothing closes.
export const LABEL_BACKTICKS_PATTERN = /\\.|(`+)(?!`)(?:.*?[^`])\1(?!`)|`+/g;

// A backtick typed as a geresh, between two Hebrew or Arabic letters.
export const RTL_WORD_BACKTICK_PATTERN = /([\u0590-\u08ff])`(?=[\u0590-\u08ff])/g;

export const BACKTICK_PLACEHOLDER = '\uE000';

export const ALERT_MARKER_PATTERN = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*/i;

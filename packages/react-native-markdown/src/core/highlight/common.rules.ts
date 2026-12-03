import { groupRule, rule } from '@/core/highlight/rules.utils';

export const WHITESPACE = rule('plain', /\s+/);
export const SLASH_LINE_COMMENT = rule('comment', /\/\/[^\n]*/);
export const BLOCK_COMMENT = rule('comment', /\/\*[\s\S]*?(?:\*\/|$)/);
export const HASH_COMMENT = rule('comment', /#[^\n]*/);
export const DOUBLE_QUOTED_STRING = rule('string', /"(?:\\.|[^"\\\n])*"?/);
export const SINGLE_QUOTED_STRING = rule('string', /'(?:\\.|[^'\\\n])*'?/);
export const TEMPLATE_STRING = rule('string', /`(?:\\[\s\S]|[^\\`])*`?/);
export const NUMBER = rule(
  'number',
  /(?:0[xX][\da-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|\d[\d_]*(?:\.[\d_]+)?(?:[eE][+-]?\d+)?|\.\d[\d_]*(?:[eE][+-]?\d+)?)[a-zA-Z]*/,
);
export const ANNOTATION = rule('meta', /@[A-Za-z_][\w.]*/);
export const CONSTANT_CASE = rule('constant', /[A-Z][A-Z\d_]+\b/);
export const TYPE_NAME = rule('type', /[A-Z][\w$]*/);
export const METHOD_CALL = groupRule(
  ['punctuation', 'function'],
  /(\.)([A-Za-z_$][\w$]*)(?=\s*\()/,
);
export const PROPERTY_ACCESS = groupRule(['punctuation', 'property'], /(\.)([A-Za-z_$][\w$]*)/);
export const FUNCTION_CALL = rule('function', /[A-Za-z_$][\w$]*(?=\s*\()/);
export const IDENTIFIER = rule('plain', /[A-Za-z_$][\w$]*/);
export const OPERATOR = rule('operator', /[+\-*/%=!<>&|^~?:]+/);
export const PUNCTUATION = rule('punctuation', /[{}[\]();,.@#\\]/);
export const JSX_TAG = groupRule(['punctuation', 'tag'], /(<\/?)([A-Za-z][\w.:-]*)/);
export const JSX_ATTRIBUTE = groupRule(['attribute', 'operator'], /([A-Za-z_][\w-]*)(=)(?=["'{])/);

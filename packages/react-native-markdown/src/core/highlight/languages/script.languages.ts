import {
  BASH_COMMANDS,
  BASH_KEYWORDS,
  PYTHON_CONSTANTS,
  PYTHON_KEYWORDS,
  PYTHON_TYPES,
  SQL_KEYWORDS,
  SQL_TYPES,
} from '@/core/constants/languageKeywords.constants';
import {
  ANNOTATION,
  BLOCK_COMMENT,
  DOUBLE_QUOTED_STRING,
  FUNCTION_CALL,
  HASH_COMMENT,
  IDENTIFIER,
  METHOD_CALL,
  NUMBER,
  OPERATOR,
  PROPERTY_ACCESS,
  PUNCTUATION,
  SINGLE_QUOTED_STRING,
  TYPE_NAME,
  WHITESPACE,
} from '@/core/highlight/common.rules';
import { groupRule, rule, wordsRule } from '@/core/highlight/rules.utils';
import type { LanguageDefinition } from '@/core/typescript/highlight.types';

export const PYTHON: LanguageDefinition = {
  name: 'python',
  aliases: ['python', 'py', 'python3'],
  rules: [
    WHITESPACE,
    HASH_COMMENT,
    rule('string', /[rRbBuUfF]{0,2}(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$))/),
    rule('string', /[rRbBuUfF]{0,2}(?:"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)/),
    ANNOTATION,
    groupRule(['keyword', 'plain', 'function'], /(def)(\s+)([A-Za-z_]\w*)/),
    groupRule(['keyword', 'plain', 'type'], /(class)(\s+)([A-Za-z_]\w*)/),
    wordsRule('keyword', PYTHON_KEYWORDS),
    wordsRule('constant', PYTHON_CONSTANTS),
    wordsRule('type', PYTHON_TYPES),
    NUMBER,
    METHOD_CALL,
    PROPERTY_ACCESS,
    TYPE_NAME,
    FUNCTION_CALL,
    IDENTIFIER,
    OPERATOR,
    PUNCTUATION,
  ],
};

export const BASH: LanguageDefinition = {
  name: 'bash',
  aliases: ['bash', 'sh', 'shell', 'zsh', 'console', 'terminal'],
  rules: [
    WHITESPACE,
    rule('variable', /\$(?:\{[^}\n]*\}|[A-Za-z_]\w*|[\d@#?$!*-])/),
    HASH_COMMENT,
    DOUBLE_QUOTED_STRING,
    SINGLE_QUOTED_STRING,
    wordsRule('keyword', BASH_KEYWORDS),
    wordsRule('function', BASH_COMMANDS),
    rule('attribute', /--?[A-Za-z][\w-]*/),
    NUMBER,
    rule('plain', /[A-Za-z_][\w.-]*/),
    rule('operator', /[|&;<>=!]+/),
    PUNCTUATION,
  ],
};

export const SQL: LanguageDefinition = {
  name: 'sql',
  aliases: ['sql', 'postgres', 'postgresql', 'mysql', 'sqlite'],
  rules: [
    WHITESPACE,
    rule('comment', /--[^\n]*/),
    BLOCK_COMMENT,
    SINGLE_QUOTED_STRING,
    rule('property', /"(?:[^"\n])*"?/),
    wordsRule('keyword', SQL_KEYWORDS, true),
    wordsRule('constant', ['null', 'true', 'false'], true),
    wordsRule('type', SQL_TYPES, true),
    NUMBER,
    FUNCTION_CALL,
    IDENTIFIER,
    OPERATOR,
    PUNCTUATION,
  ],
};

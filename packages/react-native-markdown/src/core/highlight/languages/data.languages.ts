import { YAML_CONSTANTS } from '@/core/constants/languageKeywords.constants';
import {
  BLOCK_COMMENT,
  DOUBLE_QUOTED_STRING,
  HASH_COMMENT,
  NUMBER,
  SINGLE_QUOTED_STRING,
  SLASH_LINE_COMMENT,
  WHITESPACE,
} from '@/core/highlight/common.rules';
import { groupRule, rule, wordsRule } from '@/core/highlight/rules.utils';
import type { LanguageDefinition } from '@/core/typescript/highlight.types';

export const JSON_LANGUAGE: LanguageDefinition = {
  name: 'json',
  aliases: ['json', 'jsonc', 'json5'],
  rules: [
    WHITESPACE,
    BLOCK_COMMENT,
    SLASH_LINE_COMMENT,
    groupRule(['property', 'plain', 'punctuation'], /("(?:\\.|[^"\\\n])*")(\s*)(:)/),
    DOUBLE_QUOTED_STRING,
    rule('number', /-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/),
    wordsRule('constant', ['true', 'false', 'null']),
    rule('punctuation', /[{}[\],:]/),
  ],
};

export const YAML: LanguageDefinition = {
  name: 'yaml',
  aliases: ['yaml', 'yml'],
  rules: [
    WHITESPACE,
    HASH_COMMENT,
    rule('meta', /(?:---|\.\.\.)(?=\s|$)/),
    rule('property', /[\w$."'/-]+(?=[ \t]*:(?:\s|$))/),
    DOUBLE_QUOTED_STRING,
    SINGLE_QUOTED_STRING,
    rule('variable', /[&*][\w-]+/),
    rule('meta', /![\w!]*/),
    wordsRule('constant', YAML_CONSTANTS, true),
    rule('constant', /~/),
    NUMBER,
    rule('punctuation', /-(?=\s)|[:{}[\],|>]/),
    rule('plain', /[^\s:#,[\]{}]+/),
  ],
};

export const MARKUP: LanguageDefinition = {
  name: 'markup',
  aliases: ['html', 'xml', 'svg', 'markup', 'xhtml', 'plist', 'vue'],
  rules: [
    WHITESPACE,
    rule('comment', /<!--[\s\S]*?(?:-->|$)/),
    rule('meta', /<![^>]*>?|<\?[\s\S]*?(?:\?>|$)/),
    groupRule(['punctuation', 'tag'], /(<\/?)([\w:.-]+)/),
    groupRule(['attribute', 'operator'], /([\w:.@-]+)(=)/),
    DOUBLE_QUOTED_STRING,
    SINGLE_QUOTED_STRING,
    rule('punctuation', /\/?>/),
    rule('constant', /&#?\w+;/),
    rule('plain', /[^<&\s"'=/>]+|[\s\S]/),
  ],
};

export const CSS: LanguageDefinition = {
  name: 'css',
  aliases: ['css', 'scss', 'sass', 'less'],
  rules: [
    WHITESPACE,
    BLOCK_COMMENT,
    SLASH_LINE_COMMENT,
    DOUBLE_QUOTED_STRING,
    SINGLE_QUOTED_STRING,
    rule('keyword', /@[\w-]+|!important/),
    rule('variable', /--[\w-]+|\$[\w-]+/),
    rule('number', /#[\da-fA-F]{3,8}\b/),
    rule('number', /-?(?:\d+\.?\d*|\.\d+)(?:%|[a-zA-Z]+)?/),
    rule('property', /[\w-]+(?=\s*:(?!:)[^{]*[;}\n])/),
    rule('function', /[\w-]+(?=\()/),
    rule('type', /[.#][\w-]+|::?[\w-]+/),
    rule('plain', /[\w-]+/),
    rule('punctuation', /[{}();:,>+~*[\]=]/),
  ],
};

export const DIFF: LanguageDefinition = {
  name: 'diff',
  aliases: ['diff', 'patch'],
  rules: [
    rule('meta', /(?:\+\+\+|---|@@)[^\n]*/),
    rule('inserted', /\+[^\n]*/),
    rule('deleted', /-[^\n]*/),
    rule('plain', /[^\n]+|\n/),
  ],
};

const LINE_START = '(?<![^\\n])';

export const MARKDOWN: LanguageDefinition = {
  name: 'markdown',
  aliases: ['markdown', 'md', 'mdx'],
  rules: [
    rule('comment', /<!--[\s\S]*?(?:-->|$)/),
    rule('meta', new RegExp(`${LINE_START}[ \\t]*(?:\`{3,}|~{3,})[^\\n]*`)),
    rule('meta', new RegExp(`${LINE_START}:{3,}[^\\n]*`)),
    rule('meta', new RegExp(`${LINE_START}[ \\t]*(?:-{3,}|\\*{3,}|_{3,})[ \\t]*(?=\\n|$)`)),
    groupRule(['keyword', 'function'], new RegExp(`${LINE_START}(#{1,6})([ \\t][^\\n]*)?`)),
    rule('operator', new RegExp(`${LINE_START}[ \\t]*(?:>[ \\t]?)+`)),
    rule('operator', new RegExp(`${LINE_START}[ \\t]*(?:[-*+]|\\d+[.)])(?=[ \\t])`)),
    rule('constant', /\[[ xX]\](?=[ \t])/),
    rule('variable', /\[\^[^\]\n]+\]/),
    groupRule(
      ['punctuation', 'property', 'punctuation', 'tag', 'punctuation'],
      /(!?\[)([^\]\n]*)(\]\()([^)\n]*)(\))/,
    ),
    rule('tag', /https?:\/\/[^\s)<>]+/),
    rule('string', /`[^`\n]+`/),
    rule('number', /\$\$?[^$\n]+\$\$?/),
    rule('type', /(\*\*|__)(?=\S)[^\n]*?\S\1/),
    rule('attribute', /\*(?=[^\s*])[^*\n]*?[^\s*]\*|\b_(?=\S)[^_\n]*?\S_\b/),
    rule('deleted', /~~(?=\S)[^\n]*?\S~~/),
    groupRule(['punctuation', 'tag'], /(<\/?)([A-Za-z][\w-]*)/),
    rule('punctuation', /\/?>|\|/),
    rule('plain', /\\[\s\S]|[^\n`*_~[\]!<>|$\\:]+|[\s\S]/),
  ],
};

import { Marked, type TokensList } from 'marked';

import { PARSER_CACHE_LIMIT } from '@/core/constants/parser.constants';
import { createComponentTagExtension } from '@/core/extensions/componentTag.extension';
import { directiveExtension } from '@/core/extensions/directive.extension';
import {
  footnoteDefinitionExtension,
  footnoteReferenceExtension,
} from '@/core/extensions/footnote.extension';
import { inlineMathExtension, mathBlockExtension } from '@/core/extensions/math.extension';
import type { ParseOptions } from '@/core/typescript/parser.types';

const lexerCache = new Map<string, Marked>();

const getCacheKey = ({
  gfm = true,
  breaks = false,
  math = true,
  componentNames = [],
}: ParseOptions) => `${gfm}|${breaks}|${math}|${[...componentNames].sort().join(',')}`;

const createLexer = ({
  gfm = true,
  breaks = false,
  math = true,
  componentNames = [],
}: ParseOptions) =>
  new Marked({
    gfm,
    breaks,
    extensions: [
      directiveExtension,
      createComponentTagExtension(new Set(componentNames)),
      footnoteDefinitionExtension,
      footnoteReferenceExtension,
      ...(math ? [mathBlockExtension, inlineMathExtension] : []),
    ],
  });

const getLexer = (options: ParseOptions): Marked => {
  const key = getCacheKey(options);
  const cached = lexerCache.get(key);
  if (cached) {
    return cached;
  }
  if (lexerCache.size >= PARSER_CACHE_LIMIT) {
    lexerCache.clear();
  }
  const lexer = createLexer(options);
  lexerCache.set(key, lexer);
  return lexer;
};

export const lexMarkdown = (source: string, options: ParseOptions): TokensList =>
  getLexer(options).lexer(source);

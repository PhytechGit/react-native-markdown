import type { TokensList } from 'marked';

import { lexMarkdown } from '@/core/lexer';
import { transformBlocks } from '@/core/transform/block.transform';
import { createTransformContext } from '@/core/transform/context';
import type { BlockNode, MarkdownDocument } from '@/core/typescript/ast.types';
import type { DocumentParser, ParseOptions } from '@/core/typescript/parser.types';
import { createDocument } from '@/core/utils/ast.utils';

const transformTokens = (tokens: TokensList, options: ParseOptions): MarkdownDocument =>
  createDocument(transformBlocks(tokens, createTransformContext(options)));

export const parseMarkdown = (source: string, options: ParseOptions = {}): MarkdownDocument =>
  transformTokens(lexMarkdown(source, options), options);

const areLinksEqual = (a: TokensList['links'], b: TokensList['links']) => {
  const keys = Object.keys(a);
  return (
    keys.length === Object.keys(b).length &&
    keys.every((key) => a[key]?.href === b[key]?.href && a[key]?.title === b[key]?.title)
  );
};

const countSharedPrefix = (previous: readonly BlockNode[], next: readonly BlockNode[]) => {
  let count = 0;
  while (
    count < next.length &&
    previous[count]?.key === next[count]?.key &&
    previous[count]?.raw === next[count]?.raw
  ) {
    count += 1;
  }
  return count;
};

export const createDocumentParser = (options: ParseOptions = {}): DocumentParser => {
  let previous: { source: string; links: TokensList['links']; document: MarkdownDocument } | null =
    null;
  return {
    parse: (source) => {
      if (previous?.source === source) {
        return previous.document;
      }
      const tokens = lexMarkdown(source, options);
      const parsed = transformTokens(tokens, options);
      const shared =
        previous && areLinksEqual(previous.links, tokens.links)
          ? countSharedPrefix(previous.document.blocks, parsed.blocks)
          : 0;
      const document = shared
        ? createDocument([
            ...(previous?.document.blocks.slice(0, shared) ?? []),
            ...parsed.blocks.slice(shared),
          ])
        : parsed;
      previous = { source, links: tokens.links, document };
      return document;
    },
  };
};

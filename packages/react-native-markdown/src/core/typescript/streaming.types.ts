import type { Token } from 'marked';

import type { BlockNode, MarkdownDocument } from '@/core/typescript/ast.types';

export interface IncrementalParser {
  parse: (source: string) => MarkdownDocument;
}

export interface StreamState {
  source: string;
  settledBlocks: BlockNode[];
  settledLength: number;
  headingTexts: string[];
  taskCount: number;
  definitions: readonly string[];
  document: MarkdownDocument;
}

export interface TokenSplit {
  settled: Token[];
  open: Token[];
}

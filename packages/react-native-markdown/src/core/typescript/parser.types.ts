import type { FootnoteDefinitionNode, MarkdownDocument } from '@/core/typescript/ast.types';

export interface ParseOptions {
  gfm?: boolean;
  breaks?: boolean;
  componentNames?: readonly string[];
  math?: boolean;
}

export interface Slugger {
  slug: (text: string) => string;
}

export interface FenceInfo {
  lang: string | null;
  meta: string | null;
}

export interface FootnoteUsage {
  definitions: FootnoteDefinitionNode[];
  references: string[];
}

export interface DocumentParser {
  parse: (source: string) => MarkdownDocument;
}

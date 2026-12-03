import type { Token } from 'marked';

export type ComponentTokenType = 'directive' | 'componentTag';

export interface ComponentToken {
  type: ComponentTokenType;
  raw: string;
  name: string;
  attributes: Record<string, string>;
  content: string;
  isClosed: boolean;
  tokens: Token[];
}

export interface TransformContext {
  slug: (text: string) => string;
  softBreak: string;
  nextTaskIndex: () => number;
}

export interface FootnoteDefinitionToken {
  type: 'footnoteDefinition';
  raw: string;
  id: string;
  tokens: Token[];
}

export interface FootnoteReferenceToken {
  type: 'footnoteReference';
  raw: string;
  id: string;
}

export interface MathBlockToken {
  type: 'mathBlock';
  raw: string;
  text: string;
  isClosed: boolean;
}

export interface InlineMathToken {
  type: 'inlineMath';
  raw: string;
  text: string;
}

export interface DirectiveClose {
  contentEnd: number;
  end: number;
}

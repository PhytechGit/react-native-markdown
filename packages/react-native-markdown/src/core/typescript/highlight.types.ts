export type HighlightKind =
  | 'plain'
  | 'keyword'
  | 'string'
  | 'comment'
  | 'number'
  | 'function'
  | 'type'
  | 'property'
  | 'operator'
  | 'punctuation'
  | 'tag'
  | 'attribute'
  | 'constant'
  | 'variable'
  | 'inserted'
  | 'deleted'
  | 'meta';

export type StyledHighlightKind = Exclude<HighlightKind, 'plain'>;

export interface CodeToken {
  kind: HighlightKind;
  content: string;
}

export type CodeLine = CodeToken[];

export type HighlightRule =
  | { kind: HighlightKind; pattern: RegExp }
  | { kinds: readonly HighlightKind[]; pattern: RegExp };

export interface LanguageDefinition {
  name: string;
  aliases: readonly string[];
  rules: readonly HighlightRule[];
}

export interface CLikeLanguageOptions {
  name: string;
  aliases: readonly string[];
  keywords: readonly string[];
  types?: readonly string[];
  constants?: readonly string[];
  hasTemplateStrings?: boolean;
  hasJsx?: boolean;
}

export type CodeHighlighter = (code: string, language: string | null) => CodeLine[];

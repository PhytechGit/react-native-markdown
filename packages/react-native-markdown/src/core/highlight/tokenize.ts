import type {
  CodeLine,
  CodeToken,
  HighlightKind,
  HighlightRule,
  LanguageDefinition,
} from '@/core/typescript/highlight.types';

interface RuleMatch {
  rule: HighlightRule;
  match: RegExpExecArray;
}

const pushToken = (tokens: CodeToken[], kind: HighlightKind, content: string) => {
  if (!content) {
    return;
  }
  const previous = tokens[tokens.length - 1];
  if (previous?.kind === kind) {
    previous.content += content;
    return;
  }
  tokens.push({ kind, content });
};

const findMatch = (
  rules: readonly HighlightRule[],
  code: string,
  index: number,
): RuleMatch | null => {
  for (const rule of rules) {
    rule.pattern.lastIndex = index;
    const match = rule.pattern.exec(code);
    if (match?.[0]) {
      return { rule, match };
    }
  }
  return null;
};

const pushMatch = (tokens: CodeToken[], { rule, match }: RuleMatch) => {
  if ('kind' in rule) {
    pushToken(tokens, rule.kind, match[0]);
    return;
  }
  rule.kinds.forEach((kind, group) => {
    pushToken(tokens, kind, match[group + 1] ?? '');
  });
};

export const tokenize = (code: string, language: LanguageDefinition): CodeToken[] => {
  const tokens: CodeToken[] = [];
  let index = 0;
  while (index < code.length) {
    const found = findMatch(language.rules, code, index);
    if (found) {
      pushMatch(tokens, found);
      index += found.match[0].length;
    } else {
      pushToken(tokens, 'plain', code[index] ?? '');
      index += 1;
    }
  }
  return tokens;
};

export const splitLines = (tokens: CodeToken[]): CodeLine[] => {
  const lines: CodeLine[] = [[]];
  for (const token of tokens) {
    token.content.split('\n').forEach((part, partIndex) => {
      if (partIndex > 0) {
        lines.push([]);
      }
      if (part) {
        lines[lines.length - 1]?.push({ kind: token.kind, content: part });
      }
    });
  }
  return lines;
};

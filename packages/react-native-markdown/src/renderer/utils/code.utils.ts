import type { CodeLine, HighlightKind, StyledHighlightKind } from '@/core';
import {
  CODE_STYLE_SIGNATURE_SEPARATOR,
  INLINE_WHITESPACE_PATTERN,
  NEWLINE,
} from '@/renderer/constants/renderer.constants';
import type { CodeSegment, CodeStyleGroups } from '@/renderer/typescript/codeSegments.types';
import type { CodeTheme, CodeTokenStyle } from '@/renderer/typescript/codeTheme.types';

const getStyleSignature = ({ color, fontStyle, fontWeight }: CodeTokenStyle) =>
  [color.toLowerCase(), fontStyle ?? '', fontWeight ?? ''].join(CODE_STYLE_SIGNATURE_SEPARATOR);

export const getCodeStyleGroups = (theme: CodeTheme): CodeStyleGroups => {
  const plainSignature = getStyleSignature({ color: theme.foreground });
  const representatives = new Map<string, StyledHighlightKind>();
  const groups = {} as CodeStyleGroups;
  for (const kind of Object.keys(theme.tokens) as StyledHighlightKind[]) {
    const signature = getStyleSignature(theme.tokens[kind]);
    if (signature === plainSignature) {
      groups[kind] = null;
      continue;
    }
    const representative = representatives.get(signature) ?? kind;
    representatives.set(signature, representative);
    groups[kind] = representative;
  }
  return groups;
};

const toGroup = (kind: HighlightKind, groups: CodeStyleGroups) =>
  kind === 'plain' ? null : (groups[kind] ?? null);

const appendSegment = (segments: CodeSegment[], kind: StyledHighlightKind | null, text: string) => {
  const last = segments[segments.length - 1];
  if (last && last.kind === kind) {
    last.content += text;
  } else {
    segments.push({ kind, content: text });
  }
};

const absorbWhitespace = (segments: readonly CodeSegment[]): CodeSegment[] => {
  const result: CodeSegment[] = [];
  for (let index = 0; index < segments.length; index += 1) {
    const segment = segments[index] as CodeSegment;
    const previous = result[result.length - 1];
    const next = segments[index + 1];
    const canBridge =
      segment.kind === null &&
      INLINE_WHITESPACE_PATTERN.test(segment.content) &&
      previous?.kind != null &&
      previous.kind === next?.kind;
    if (canBridge && next) {
      previous.content += segment.content + next.content;
      index += 1;
    } else {
      result.push({ ...segment });
    }
  }
  return result;
};

export const toCodeSegments = (lines: readonly CodeLine[], groups: CodeStyleGroups) => {
  const segments: CodeSegment[] = [];
  lines.forEach((line, lineIndex) => {
    if (lineIndex > 0) {
      appendSegment(segments, null, NEWLINE);
    }
    for (const token of line) {
      appendSegment(segments, toGroup(token.kind, groups), token.content);
    }
  });
  return absorbWhitespace(segments);
};

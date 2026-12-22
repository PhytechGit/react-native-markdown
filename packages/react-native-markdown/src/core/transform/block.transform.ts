import type { MarkedToken, Token, Tokens } from 'marked';

import {
  COMPONENT_TAG_EXTENSION_NAME,
  DEFAULT_LIST_START,
  DIRECTIVE_EXTENSION_NAME,
  FOOTNOTE_DEFINITION_EXTENSION_NAME,
  HTML_TAG_PATTERN,
  MATH_BLOCK_EXTENSION_NAME,
} from '@/core/constants/parser.constants';
import { transformInline } from '@/core/transform/inline.transform';
import type {
  BlockNode,
  ComponentNode,
  HeadingDepth,
  ListItemNode,
  ListNode,
  TableCell,
} from '@/core/typescript/ast.types';
import type {
  ComponentToken,
  FootnoteDefinitionToken,
  MathBlockToken,
  TransformContext,
} from '@/core/typescript/tokens.types';
import { extractAlert } from '@/core/utils/alert.utils';
import { detectBlockDirection, detectDirection } from '@/core/utils/direction.utils';
import { decodeHtmlEntities } from '@/core/utils/entities.utils';
import { isFenceClosed, parseFenceInfo } from '@/core/utils/fence.utils';
import { getInlinePlainText } from '@/core/utils/text.utils';
import { isCustomToken } from '@/core/utils/tokens.utils';

type BlockDraft = BlockNode extends infer Node
  ? Node extends BlockNode
    ? Omit<Node, 'key' | 'direction'>
    : never
  : never;

const isComponentToken = (token: Token): token is Token & ComponentToken =>
  token.type === DIRECTIVE_EXTENSION_NAME || token.type === COMPONENT_TAG_EXTENSION_NAME;

const finalize = (draft: BlockDraft, key: string): BlockNode => {
  const node = { ...draft, key, direction: null } as BlockNode;
  node.direction = detectBlockDirection(node);
  return node;
};

const toTableCell = (cell: Tokens.TableCell, context: TransformContext): TableCell => {
  const children = transformInline(cell.tokens, context.softBreak);
  const plainText = getInlinePlainText(children);
  return { children, plainText, direction: detectDirection(plainText) };
};

const toListItem = (
  item: Tokens.ListItem,
  context: TransformContext,
  key: string,
  depth: number,
): ListItemNode => {
  const taskIndex = item.task ? context.nextTaskIndex() : null;
  return finalize(
    {
      type: 'listItem',
      raw: item.raw,
      checked: item.task ? item.checked === true : null,
      taskIndex,
      children: transformBlocks(item.tokens, context, `${key}.`, depth + 1),
    },
    key,
  ) as ListItemNode;
};

const toList = (token: Tokens.List, context: TransformContext, key: string, depth: number) =>
  ({
    type: 'list',
    raw: token.raw,
    ordered: token.ordered,
    start: token.start === '' ? DEFAULT_LIST_START : token.start,
    depth,
    items: token.items.map((item, index) => toListItem(item, context, `${key}-${index}`, depth)),
  }) satisfies Omit<ListNode, 'key' | 'direction'>;

const toComponent = (
  token: ComponentToken,
  context: TransformContext,
  key: string,
  depth: number,
): Omit<ComponentNode, 'key' | 'direction'> => ({
  type: 'component',
  raw: token.raw,
  name: token.name,
  source: token.type === DIRECTIVE_EXTENSION_NAME ? 'directive' : 'tag',
  attributes: token.attributes,
  content: token.content,
  children: transformBlocks(token.tokens, context, `${key}.`, depth),
  isClosed: token.isClosed,
});

const toBlockquote = (
  token: Tokens.Blockquote,
  context: TransformContext,
  key: string,
  depth: number,
): BlockDraft => {
  const children = transformBlocks(token.tokens, context, `${key}.`, depth);
  const alert = extractAlert(children);
  return alert
    ? { type: 'alert', raw: token.raw, kind: alert.kind, children: alert.children }
    : { type: 'blockquote', raw: token.raw, children };
};

const toHtmlDraft = (token: Tokens.HTML | Tokens.Tag): BlockDraft | null => {
  const value = decodeHtmlEntities(token.text.replace(HTML_TAG_PATTERN, '')).trim();
  return value ? { type: 'html', raw: token.raw, value } : null;
};

const toBlockDraft = (
  token: Token,
  context: TransformContext,
  key: string,
  depth: number,
): BlockDraft | null => {
  if (isComponentToken(token)) {
    return toComponent(token, context, key, depth);
  }
  if (isCustomToken<FootnoteDefinitionToken>(token, FOOTNOTE_DEFINITION_EXTENSION_NAME)) {
    return {
      type: 'footnoteDefinition',
      raw: token.raw,
      id: token.id,
      children: transformBlocks(token.tokens, context, `${key}.`, depth),
    };
  }
  if (isCustomToken<MathBlockToken>(token, MATH_BLOCK_EXTENSION_NAME)) {
    return { type: 'math', raw: token.raw, value: token.text, isClosed: token.isClosed };
  }
  const marked = token as MarkedToken;
  switch (marked.type) {
    case 'heading': {
      const children = transformInline(marked.tokens, context.softBreak);
      return {
        type: 'heading',
        raw: marked.raw,
        depth: marked.depth as HeadingDepth,
        slug: context.slug(getInlinePlainText(children)),
        children,
      };
    }
    case 'paragraph':
      return {
        type: 'paragraph',
        raw: marked.raw,
        children: transformInline(marked.tokens, context.softBreak),
      };
    case 'text':
      return {
        type: 'paragraph',
        raw: marked.raw,
        children: transformInline(marked.tokens ?? [marked], context.softBreak),
      };
    case 'blockquote':
      return toBlockquote(marked, context, key, depth);
    case 'list':
      return toList(marked, context, key, depth);
    case 'code': {
      const isIndented = marked.codeBlockStyle === 'indented';
      const info = parseFenceInfo(isIndented ? undefined : marked.lang);
      return {
        type: 'code',
        raw: marked.raw,
        lang: info.lang,
        meta: info.meta,
        value: marked.text,
        isClosed: isIndented || isFenceClosed(marked.raw),
      };
    }
    case 'table':
      return {
        type: 'table',
        raw: marked.raw,
        align: marked.align,
        header: marked.header.map((cell) => toTableCell(cell, context)),
        rows: marked.rows.map((row) => row.map((cell) => toTableCell(cell, context))),
      };
    case 'hr':
      return { type: 'thematicBreak', raw: marked.raw };
    case 'html':
      return toHtmlDraft(marked);
    default:
      return null;
  }
};

export const transformBlocks = (
  tokens: Token[],
  context: TransformContext,
  keyPrefix = '',
  depth = 0,
  startIndex = 0,
): BlockNode[] => {
  const blocks: BlockNode[] = [];
  for (const token of tokens) {
    const key = `${keyPrefix}${startIndex + blocks.length}`;
    const draft = toBlockDraft(token, context, key, depth);
    if (draft) {
      blocks.push(finalize(draft, key));
    }
  }
  return blocks;
};

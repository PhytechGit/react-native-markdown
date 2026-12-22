export type Direction = 'ltr' | 'rtl';

export type TableAlign = 'left' | 'center' | 'right' | null;

export type HeadingDepth = 1 | 2 | 3 | 4 | 5 | 6;

export interface TextNode {
  type: 'text';
  value: string;
}

export interface StrongNode {
  type: 'strong';
  children: InlineNode[];
}

export interface EmphasisNode {
  type: 'emphasis';
  children: InlineNode[];
}

export interface DeleteNode {
  type: 'delete';
  children: InlineNode[];
}

export interface InlineCodeNode {
  type: 'inlineCode';
  value: string;
}

export interface LinkNode {
  type: 'link';
  url: string;
  title: string | null;
  children: InlineNode[];
}

export interface ImageNode {
  type: 'image';
  url: string;
  alt: string;
  title: string | null;
}

export interface BreakNode {
  type: 'break';
}

export interface InlineMathNode {
  type: 'inlineMath';
  value: string;
}

export interface FootnoteReferenceNode {
  type: 'footnoteReference';
  id: string;
}

export type InlineNode =
  | TextNode
  | StrongNode
  | EmphasisNode
  | DeleteNode
  | InlineCodeNode
  | LinkNode
  | ImageNode
  | BreakNode
  | InlineMathNode
  | FootnoteReferenceNode;

interface BlockBase {
  key: string;
  raw: string;
  direction: Direction | null;
}

export interface HeadingNode extends BlockBase {
  type: 'heading';
  depth: HeadingDepth;
  slug: string;
  children: InlineNode[];
}

export interface ParagraphNode extends BlockBase {
  type: 'paragraph';
  children: InlineNode[];
}

export interface BlockquoteNode extends BlockBase {
  type: 'blockquote';
  children: BlockNode[];
}

export interface ListItemNode extends BlockBase {
  type: 'listItem';
  checked: boolean | null;
  taskIndex: number | null;
  children: BlockNode[];
}

export interface ListNode extends BlockBase {
  type: 'list';
  ordered: boolean;
  start: number;
  depth: number;
  items: ListItemNode[];
}

export interface CodeNode extends BlockBase {
  type: 'code';
  lang: string | null;
  meta: string | null;
  value: string;
  isClosed: boolean;
}

export interface TableCell {
  children: InlineNode[];
  plainText: string;
  direction: Direction | null;
}

export interface TableNode extends BlockBase {
  type: 'table';
  align: TableAlign[];
  header: TableCell[];
  rows: TableCell[][];
}

export interface ThematicBreakNode extends BlockBase {
  type: 'thematicBreak';
}

export interface HtmlNode extends BlockBase {
  type: 'html';
  value: string;
}

export type ComponentSource = 'directive' | 'tag';

export interface ComponentNode extends BlockBase {
  type: 'component';
  name: string;
  source: ComponentSource;
  attributes: Record<string, string>;
  content: string;
  children: BlockNode[];
  isClosed: boolean;
}

export type AlertKind = 'note' | 'tip' | 'important' | 'warning' | 'caution';

export interface AlertNode extends BlockBase {
  type: 'alert';
  kind: AlertKind;
  children: BlockNode[];
}

export interface MathNode extends BlockBase {
  type: 'math';
  value: string;
  isClosed: boolean;
}

export interface FootnoteDefinitionNode extends BlockBase {
  type: 'footnoteDefinition';
  id: string;
  children: BlockNode[];
}

export type BlockNode =
  | HeadingNode
  | ParagraphNode
  | BlockquoteNode
  | ListNode
  | ListItemNode
  | CodeNode
  | TableNode
  | ThematicBreakNode
  | HtmlNode
  | ComponentNode
  | AlertNode
  | MathNode
  | FootnoteDefinitionNode;

export type BlockType = BlockNode['type'];

export type InlineType = InlineNode['type'];

export interface MarkdownDocument {
  blocks: BlockNode[];
  footnotes: FootnoteDefinitionNode[];
  direction: Direction | null;
}

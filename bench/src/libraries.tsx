import { createIncrementalParser, Markdown, parseMarkdown } from '@phytech/react-native-markdown';
import { lexer } from 'marked';
import type { ReactElement } from 'react';
import MarkdownDisplay, {
  MarkdownIt as DisplayMarkdownIt,
  parser as displayParser,
} from 'react-native-markdown-display';
import MarkdownRenderer, {
  MarkdownIt as RendererMarkdownIt,
  parser as rendererParser,
} from 'react-native-markdown-renderer';
import MarkedMarkdown, { MarkedLexer } from 'react-native-marked';

export interface Parser {
  label: string;
  /** Returns a function that parses the latest full text; incremental parsers keep state in it. */
  create: () => (source: string) => unknown;
}

export type RenderPhase = 'initial' | 'stream';

export interface Renderer {
  label: string;
  phases: RenderPhase[];
  element: (source: string) => ReactElement;
}

// Both markdown-it based libraries stop at their own AST when handed a renderer that returns it.
const returnAst = (ast: unknown) => ast;
type DisplayRender = Parameters<typeof displayParser>[1];
type RendererRender = Parameters<typeof rendererParser>[1];

// Same instances the libraries create by default (`typographer: true`), built once so the parse
// numbers measure parsing, not construction.
const displayMarkdownIt = DisplayMarkdownIt({ typographer: true });
const rendererMarkdownIt = RendererMarkdownIt({ typographer: true });

const OURS = '@phytech/react-native-markdown';

export const OUR_PARSER: Parser = { label: `${OURS} (full parse)`, create: () => parseMarkdown };

export const OUR_INCREMENTAL_PARSER: Parser = {
  label: `${OURS} (incremental)`,
  create: () => createIncrementalParser().parse,
};

export const COMPETITOR_PARSERS: Parser[] = [
  {
    label: 'react-native-markdown-display',
    create: () => (source) =>
      displayParser(source, returnAst as unknown as DisplayRender, displayMarkdownIt),
  },
  { label: 'react-native-marked (lexer only)', create: () => (source) => MarkedLexer(source) },
  {
    label: 'react-native-markdown-renderer',
    create: () => (source) =>
      rendererParser(source, returnAst as unknown as RendererRender, rendererMarkdownIt),
  },
];

export const BASELINE_PARSERS: Parser[] = [
  { label: 'marked.lexer (raw, gfm)', create: () => (source) => lexer(source, { gfm: true }) },
  {
    label: 'markdown-it 14 .parse (raw)',
    create: () => (source) => rendererMarkdownIt.parse(source, {}),
  },
];

// Renders every block: react-native-marked's default FlatList otherwise only mounts the first
// 8 items in a test renderer, which would understate its cost.
const MARKED_FLAT_LIST_PROPS = { initialNumToRender: 100_000 };

export const RENDERERS: Renderer[] = [
  {
    label: OURS,
    phases: ['initial', 'stream'],
    element: (source) => <Markdown>{source}</Markdown>,
  },
  {
    label: `${OURS}, highlighter off`,
    phases: ['initial'],
    element: (source) => <Markdown highlighter={false}>{source}</Markdown>,
  },
  {
    label: `${OURS} streaming`,
    phases: ['stream'],
    element: (source) => <Markdown streaming>{source}</Markdown>,
  },
  {
    label: `${OURS} streaming, highlighter off`,
    phases: ['stream'],
    element: (source) => (
      <Markdown streaming highlighter={false}>
        {source}
      </Markdown>
    ),
  },
  {
    label: 'react-native-markdown-display',
    phases: ['initial', 'stream'],
    element: (source) => <MarkdownDisplay>{source}</MarkdownDisplay>,
  },
  {
    label: 'react-native-marked',
    phases: ['initial', 'stream'],
    element: (source) => <MarkedMarkdown value={source} flatListProps={MARKED_FLAT_LIST_PROPS} />,
  },
  {
    label: 'react-native-markdown-renderer',
    phases: ['initial', 'stream'],
    element: (source) => <MarkdownRenderer>{source}</MarkdownRenderer>,
  },
];

import type { Token } from 'marked';

import { LINK_DEFINITION_TOKEN_TYPE, SPACE_TOKEN_TYPE } from '@/core/constants/streaming.constants';
import { lexMarkdown } from '@/core/lexer';
import { normalizeLineEndings, repairMarkdown } from '@/core/streaming/repair';
import { transformBlocks } from '@/core/transform/block.transform';
import { createTransformContext } from '@/core/transform/context';
import type { ParseOptions } from '@/core/typescript/parser.types';
import type { IncrementalParser, StreamState, TokenSplit } from '@/core/typescript/streaming.types';
import { collectHeadingTexts, countTasks, createDocument } from '@/core/utils/ast.utils';

const EMPTY_STATE: StreamState = {
  source: '',
  settledBlocks: [],
  settledLength: 0,
  headingTexts: [],
  taskCount: 0,
  definitions: [],
  document: { blocks: [], footnotes: [], direction: null },
};

const isSpace = (token: Token) => token.type === SPACE_TOKEN_TYPE;

// A block only settles once a blank line follows it: without one, the next line can still turn out
// to be its continuation, for example a paragraph followed by what looked like the start of a directive.
const splitAtLastBlock = (tokens: Token[]): TokenSplit => {
  const lastContentIndex = tokens.findLastIndex((token) => !isSpace(token));
  const splitIndex = tokens.slice(0, Math.max(lastContentIndex, 0)).findLastIndex(isSpace) + 1;
  return { settled: tokens.slice(0, splitIndex), open: tokens.slice(splitIndex) };
};

const getRawLength = (tokens: Token[]) =>
  tokens.reduce((length, token) => length + token.raw.length, 0);

const isDefinition = (token: Token) => token.type === LINK_DEFINITION_TOKEN_TYPE;

const getDefinitions = (tokens: Token[]) =>
  tokens.filter(isDefinition).map((token) => `${token.raw.trimEnd()}\n`);

const countPrefixTokens = (tokens: Token[], prefixLength: number): number | null => {
  let consumed = 0;
  let count = 0;
  while (consumed < prefixLength) {
    const token = tokens[count];
    if (!token || (!isDefinition(token) && token.type !== SPACE_TOKEN_TYPE)) {
      return null;
    }
    consumed += token.raw.length;
    count += 1;
  }
  return consumed === prefixLength ? count : null;
};

const lexTail = (tail: string, definitions: readonly string[], options: ParseOptions) => {
  if (!definitions.length) {
    return lexMarkdown(tail, options);
  }
  const prefix = `${definitions.join('')}\n`;
  const tokens = lexMarkdown(prefix + tail, options);
  const prefixCount = countPrefixTokens(tokens, prefix.length);
  return prefixCount === null ? lexMarkdown(tail, options) : tokens.slice(prefixCount);
};

const parseTail = (source: string, previous: StreamState, options: ParseOptions): StreamState => {
  const tail = repairMarkdown(source.slice(previous.settledLength));
  const { settled, open } = splitAtLastBlock(lexTail(tail, previous.definitions, options));
  const context = createTransformContext(options, previous);
  const newlySettled = transformBlocks(settled, context, '', 0, previous.settledBlocks.length);
  const settledBlocks = [...previous.settledBlocks, ...newlySettled];
  const openBlocks = transformBlocks(open, context, '', 0, settledBlocks.length);
  const blocks = [...settledBlocks, ...openBlocks];
  return {
    source,
    settledBlocks,
    settledLength: previous.settledLength + getRawLength(settled),
    headingTexts: [...previous.headingTexts, ...collectHeadingTexts(newlySettled)],
    taskCount: previous.taskCount + countTasks(newlySettled),
    definitions: [...previous.definitions, ...getDefinitions(settled)],
    document: createDocument(blocks),
  };
};

export const createIncrementalParser = (options: ParseOptions = {}): IncrementalParser => {
  let state = EMPTY_STATE;
  return {
    parse: (input) => {
      const source = normalizeLineEndings(input);
      if (source === state.source) {
        return state.document;
      }
      const canResume = source.startsWith(state.source);
      state = parseTail(source, canResume ? state : EMPTY_STATE, options);
      return state.document;
    },
  };
};

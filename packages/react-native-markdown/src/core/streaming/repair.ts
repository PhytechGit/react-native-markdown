import {
  INLINE_MATH_PATTERNS,
  MATH_BLOCK_BRACKET_PATTERN,
  MATH_BLOCK_DOLLAR_PATTERN,
} from '@/core/constants/parser.constants';
import {
  BACKTICK,
  BARE_URL_PATTERN,
  BLANK_LINE_PATTERN,
  EMPHASIS_MARKERS,
  ESCAPE_CHAR,
  FENCE_LINE_PATTERN,
  FOOTNOTE_LABEL_PREFIX,
  IMAGE_MARKER,
  LINE_ENDING_PATTERN,
  LINE_START_ANCHOR,
  LINK_DESTINATION_CLOSER,
  LINK_DESTINATION_OPENER,
  LINK_TEXT_CLOSER,
  LINK_TEXT_OPENER,
  LIST_BULLET_CHAR,
  MATH_START_CHARS,
  PENDING_FENCE_LINE_PATTERN,
  PENDING_LIST_NUMBER_PATTERN,
  RAW_LINE_PATTERNS,
  STICKY_FLAG,
  TABLE_CELL_SEPARATOR,
  TABLE_EDGE_PIPES_PATTERN,
  TABLE_ROW_PATTERN,
  TABLE_SEPARATOR_CELL_PATTERN,
  TAG_CLOSER,
  TAG_OPEN_PATTERN,
  UNDERSCORE,
  URL_BOUNDARY_PATTERN,
  URL_TRAILING_PUNCTUATION_PATTERN,
  WHITESPACE_CHAR_PATTERN,
  WORD_CHAR_PATTERN,
} from '@/core/constants/streaming.constants';
import { maskNameBackticks, unmaskBackticks } from '@/core/utils/nameBackticks.utils';

interface FenceScan {
  openFence: string | null;
  closedEnd: number;
}

interface MarkerScan {
  openMarkers: string[];
  danglingIndex: number | null;
  unclosedCode: string | null;
}

const isWhitespace = (char: string | undefined) =>
  char === undefined || WHITESPACE_CHAR_PATTERN.test(char);

const isWordChar = (char: string | undefined) => char !== undefined && WORD_CHAR_PATTERN.test(char);

export const normalizeLineEndings = (source: string): string =>
  source.includes('\r') ? source.replace(LINE_ENDING_PATTERN, '\n') : source;

const scanFences = (source: string): FenceScan => {
  let openFence: string | null = null;
  let closedEnd = 0;
  let lineStart = 0;
  for (const line of source.split('\n')) {
    const lineEnd = lineStart + line.length;
    const match = FENCE_LINE_PATTERN.exec(line);
    const fence = match?.[1];
    if (fence && !openFence) {
      openFence = fence;
    } else if (
      fence &&
      openFence &&
      fence[0] === openFence[0] &&
      fence.length >= openFence.length &&
      !match[2]?.trim()
    ) {
      openFence = null;
      closedEnd = lineEnd;
    }
    lineStart = lineEnd + 1;
  }
  return { openFence, closedEnd };
};

export const isInsideOpenFence = (source: string): boolean => scanFences(source).openFence !== null;

const getLastBlockStart = (source: string): number => {
  let start = 0;
  for (const match of source.matchAll(BLANK_LINE_PATTERN)) {
    start = match.index + match[0].length;
  }
  return start;
};

const splitCells = (row: string) =>
  row.trim().replace(TABLE_EDGE_PIPES_PATTERN, '').split(TABLE_CELL_SEPARATOR);

const countCells = (row: string) => splitCells(row).length;

const isTableSeparator = (row: string) =>
  splitCells(row).every((cell) => TABLE_SEPARATOR_CELL_PATTERN.test(cell.trim()));

export const hideIncompleteTable = (block: string): string => {
  const lines = block.split('\n');
  let tableStart = lines.length;
  while (tableStart > 0 && TABLE_ROW_PATTERN.test(lines[tableStart - 1] ?? '')) {
    tableStart -= 1;
  }
  const header = lines[tableStart];
  if (header === undefined) {
    return block;
  }
  const separator = lines[tableStart + 1];
  const isComplete =
    separator !== undefined &&
    isTableSeparator(separator) &&
    countCells(separator) >= countCells(header);
  return isComplete ? block : lines.slice(0, tableStart).join('\n');
};

export const hidePendingListNumber = (block: string): string => {
  const lastLineStart = block.lastIndexOf('\n') + 1;
  return PENDING_LIST_NUMBER_PATTERN.test(block.slice(lastLineStart))
    ? block.slice(0, lastLineStart)
    : block;
};

const replaceIncompleteLink = (line: string, bracket: number, textEnd: number): string => {
  const isImage = line[bracket - 1] === IMAGE_MARKER;
  const text = line.slice(bracket + 1, textEnd);
  const kept = isImage || text.startsWith(FOOTNOTE_LABEL_PREFIX) ? '' : text;
  return line.slice(0, isImage ? bracket - 1 : bracket) + kept;
};

const trimIncompleteLinkDestination = (line: string): string => {
  const lastCloser = line.lastIndexOf(LINK_DESTINATION_CLOSER);
  let bracket = -1;
  for (let index = 0; index < line.length; index += 1) {
    if (line[index] === LINK_TEXT_CLOSER) {
      const opensDestination = line.startsWith(LINK_DESTINATION_OPENER, index);
      if (
        bracket !== -1 &&
        opensDestination &&
        index + LINK_DESTINATION_OPENER.length > lastCloser
      ) {
        return replaceIncompleteLink(line, bracket, index);
      }
      bracket = -1;
    } else if (line[index] === LINK_TEXT_OPENER && bracket === -1) {
      bracket = index;
    }
  }
  return line;
};

const trimIncompleteLinkText = (line: string): string => {
  const bracket = line.indexOf(LINK_TEXT_OPENER, line.lastIndexOf(LINK_TEXT_CLOSER) + 1);
  return bracket === -1 ? line : replaceIncompleteLink(line, bracket, line.length);
};

export const trimIncompleteLink = (block: string): string => {
  const lastLineStart = block.lastIndexOf('\n') + 1;
  const lastLine = trimIncompleteLinkText(
    trimIncompleteLinkDestination(block.slice(lastLineStart)),
  );
  return block.slice(0, lastLineStart) + lastLine;
};

const isIndent = (char: string | undefined) => char === ' ' || char === '\t';

const isListBullet = (block: string, index: number) => {
  let cursor = index - 1;
  while (isIndent(block[cursor])) {
    cursor -= 1;
  }
  return (
    block[index] === LIST_BULLET_CHAR &&
    (cursor < 0 || block[cursor] === '\n') &&
    isIndent(block[index + 1])
  );
};

const findMarker = (block: string, index: number) =>
  EMPHASIS_MARKERS.find((marker) => block.startsWith(marker, index)) ?? null;

const toSticky = (pattern: RegExp) =>
  new RegExp(
    pattern.source.startsWith(LINE_START_ANCHOR) ? pattern.source.slice(1) : pattern.source,
    pattern.flags + STICKY_FLAG,
  );

const LINE_START_MATH_PATTERNS = [
  MATH_BLOCK_DOLLAR_PATTERN,
  MATH_BLOCK_BRACKET_PATTERN,
  ...INLINE_MATH_PATTERNS,
].map(toSticky);

const INLINE_MATH_STICKY_PATTERNS = INLINE_MATH_PATTERNS.map(toSticky);

const matchEnd = (patterns: readonly RegExp[], text: string, index: number): number | null => {
  for (const pattern of patterns) {
    pattern.lastIndex = index;
    const match = pattern.exec(text);
    if (match?.[0]) {
      return index + match[0].length;
    }
  }
  return null;
};

const isLineStart = (block: string, index: number) => index === 0 || block[index - 1] === '\n';

const findRawLineEnd = (block: string, index: number): number | null =>
  isLineStart(block, index) ? matchEnd(RAW_LINE_PATTERNS, block, index) : null;

const findMathEnd = (block: string, index: number): number | null => {
  if (!MATH_START_CHARS.has(block[index] ?? '')) {
    return null;
  }
  return matchEnd(
    isLineStart(block, index) ? LINE_START_MATH_PATTERNS : INLINE_MATH_STICKY_PATTERNS,
    block,
    index,
  );
};

const findLinkDestinationEnd = (block: string, index: number): number | null => {
  if (!block.startsWith(LINK_DESTINATION_OPENER, index)) {
    return null;
  }
  const closing = block.indexOf(LINK_DESTINATION_CLOSER, index + LINK_DESTINATION_OPENER.length);
  return closing === -1 ? block.length : closing + 1;
};

const findTagEnd = (block: string, index: number, lastTagCloser: number): number | null => {
  if (index > lastTagCloser || matchEnd([TAG_OPEN_PATTERN], block, index) === null) {
    return null;
  }
  return block.indexOf(TAG_CLOSER, index) + 1;
};

const findBareUrlEnd = (block: string, index: number): number | null => {
  if (index > 0 && !URL_BOUNDARY_PATTERN.test(block[index - 1] ?? '')) {
    return null;
  }
  const end = matchEnd([BARE_URL_PATTERN], block, index);
  if (end === null) {
    return null;
  }
  return index + block.slice(index, end).replace(URL_TRAILING_PUNCTUATION_PATTERN, '').length;
};

const findVerbatimEnd = (block: string, index: number, lastTagCloser: number): number | null =>
  findRawLineEnd(block, index) ??
  findMathEnd(block, index) ??
  findLinkDestinationEnd(block, index) ??
  findTagEnd(block, index, lastTagCloser) ??
  findBareUrlEnd(block, index);

const canMarkerOpen = (marker: string, before: string | undefined, after: string | undefined) =>
  !isWhitespace(after) && !(marker.startsWith(UNDERSCORE) && isWordChar(before));

const canMarkerClose = (marker: string, before: string | undefined, after: string | undefined) =>
  !isWhitespace(before) && !(marker.startsWith(UNDERSCORE) && isWordChar(after));

const scanMarkers = (block: string): MarkerScan => {
  const contentEnd = block.trimEnd().length;
  const lastTagCloser = block.lastIndexOf(TAG_CLOSER);
  const openMarkers: string[] = [];
  let danglingIndex: number | null = null;
  let index = 0;
  while (index < block.length) {
    const verbatimEnd = findVerbatimEnd(block, index, lastTagCloser);
    if (verbatimEnd !== null && verbatimEnd > index) {
      index = verbatimEnd;
      continue;
    }
    const char = block[index];
    if (char === ESCAPE_CHAR) {
      index += 2;
      continue;
    }
    if (char === BACKTICK) {
      let runLength = 1;
      while (block[index + runLength] === BACKTICK) {
        runLength += 1;
      }
      const fence = BACKTICK.repeat(runLength);
      const closing = block.indexOf(fence, index + runLength);
      if (closing === -1 && isWordChar(block[index - 1])) {
        index += runLength;
        continue;
      }
      if (closing === -1) {
        return { openMarkers, danglingIndex, unclosedCode: fence };
      }
      index = closing + runLength;
      continue;
    }
    const marker = findMarker(block, index);
    if (!marker || isListBullet(block, index)) {
      index += 1;
      continue;
    }
    const before = block[index - 1];
    const after = block[index + marker.length];
    if (openMarkers[openMarkers.length - 1] === marker && canMarkerClose(marker, before, after)) {
      openMarkers.pop();
    } else if (canMarkerOpen(marker, before, after)) {
      openMarkers.push(marker);
    } else if (index + marker.length >= contentEnd) {
      danglingIndex = index;
    }
    index += marker.length;
  }
  return { openMarkers, danglingIndex, unclosedCode: null };
};

export const closeInlineMarkers = (block: string): string => {
  const { openMarkers, danglingIndex, unclosedCode } = scanMarkers(block);
  const text = danglingIndex === null ? block : block.slice(0, danglingIndex);
  const trailingWhitespace = text.slice(text.trimEnd().length);
  const closers = (unclosedCode ?? '') + [...openMarkers].reverse().join('');
  return closers ? text.trimEnd() + closers + trailingWhitespace : text;
};

const isPendingFenceLine = (line: string, openFence: string) => {
  if (FENCE_LINE_PATTERN.test(line)) {
    return true;
  }
  const run = PENDING_FENCE_LINE_PATTERN.exec(line)?.[1];
  return run !== undefined && run[0] === openFence[0];
};

const trimPendingFenceLine = (source: string, openFence: string): string => {
  const lastLineStart = source.lastIndexOf('\n') + 1;
  return isPendingFenceLine(source.slice(lastLineStart), openFence)
    ? source.slice(0, lastLineStart)
    : source;
};

export const repairMarkdown = (input: string): string => {
  const source = normalizeLineEndings(input);
  const { openFence, closedEnd } = scanFences(source);
  if (openFence) {
    return trimPendingFenceLine(source, openFence);
  }
  const blockStart = Math.max(getLastBlockStart(source), closedEnd);
  const lastBlock = source.slice(blockStart);
  const masked = maskNameBackticks(lastBlock);
  const block = closeInlineMarkers(
    trimIncompleteLink(hideIncompleteTable(hidePendingListNumber(masked))),
  );
  return source.slice(0, blockStart) + (masked === lastBlock ? block : unmaskBackticks(block));
};

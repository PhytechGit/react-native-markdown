import {
  BACKTICK_PLACEHOLDER,
  LABEL_BACKTICKS_PATTERN,
  LINK_LABEL_PATTERN,
  RTL_WORD_BACKTICK_PATTERN,
} from '@/core/constants/parser.constants';
import { BACKTICK, WORD_CHAR_PATTERN } from '@/core/constants/streaming.constants';

const maskLabel = (label: string) =>
  label.replace(LABEL_BACKTICKS_PATTERN, (match, fence: string | undefined, offset: number) =>
    match === BACKTICK && fence === undefined && WORD_CHAR_PATTERN.test(label[offset - 1] ?? '')
      ? BACKTICK_PLACEHOLDER
      : match,
  );

// A lone backtick in a name, as in "ג`ם 641", can pair with a later one into a code span,
// even out of a link label, and marked drops bold that contains it.
// The placeholder is one character long, so offsets into the source stay valid.
export const maskNameBackticks = (source: string): string =>
  source.includes(BACKTICK) && !source.includes(BACKTICK_PLACEHOLDER)
    ? source
        .replace(RTL_WORD_BACKTICK_PATTERN, `$1${BACKTICK_PLACEHOLDER}`)
        .replace(LINK_LABEL_PATTERN, maskLabel)
    : source;

export const unmaskBackticks = (text: string): string =>
  text.replaceAll(BACKTICK_PLACEHOLDER, BACKTICK);

export const unmaskTokens = (value: unknown): void => {
  if (typeof value !== 'object' || value === null) {
    return;
  }
  const record = value as Record<string, unknown>;
  for (const [key, child] of Object.entries(record)) {
    if (typeof child === 'string') {
      record[key] = unmaskBackticks(child);
    } else {
      unmaskTokens(child);
    }
  }
};

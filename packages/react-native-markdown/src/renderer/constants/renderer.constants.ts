import type { Direction } from '@/core';
import type { MarkdownCallbacks, MarkdownLabels } from '@/renderer/typescript/config.types';

export const DEFAULT_LABELS: MarkdownLabels = {
  copy: 'Copy',
  copied: 'Copied',
  alerts: {
    note: 'Note',
    tip: 'Tip',
    important: 'Important',
    warning: 'Warning',
    caution: 'Caution',
  },
};

export const COPY_FEEDBACK_DURATION_MS = 1500;

export const DEFAULT_LIST_BULLET = '•';

export const LIST_BULLETS: readonly string[] = [DEFAULT_LIST_BULLET, '◦', '▪'];

export const RTL_MARK = '\u200F';

// The trailing right-to-left mark keeps the period on the text side of the number, on every platform.
export const ORDERED_MARKER_SUFFIX: Readonly<Record<Direction, string>> = {
  ltr: '.',
  rtl: `.${RTL_MARK}`,
};

export const TASK_CHECKMARK = '✓';

export const AVERAGE_CHAR_WIDTH_RATIO = 0.56;

export const STRONG_TEXT_WIDTH_FACTOR = 1.06;

export const MONO_CHAR_WIDTH_RATIO = 0.62;

export const INLINE_CODE_PADDING_CHARS = 2;

export const DEFAULT_FENCE_COMPONENT_CONTENT = '{}';

export const CALLBACK_KEYS = [
  'onLinkPress',
  'onLinkLongPress',
  'onImagePress',
  'onTaskToggle',
  'onCodeCopy',
  'onComponentAction',
  'onAnchorPress',
] as const satisfies readonly (keyof MarkdownCallbacks)[];

export const CALLBACK_KEYS_SEPARATOR = ',';

export const PLACEHOLDER_PULSE_DURATION_MS = 900;

export const PLACEHOLDER_PULSE_MIN_OPACITY = 0.45;

export const DEFAULT_STREAMING_CARET = '▍';

export const ANCHOR_PREFIX = '#';

export const FOOTNOTE_ANCHOR_PREFIX = 'footnote-';

export const REACT_ELEMENT_KEY = '$$typeof';

export const IMAGE_SIZE_CACHE_LIMIT = 256;

export const CODE_STYLE_SIGNATURE_SEPARATOR = '|';

export const NEWLINE = '\n';

export const INLINE_WHITESPACE_PATTERN = /^[ \t]+$/;

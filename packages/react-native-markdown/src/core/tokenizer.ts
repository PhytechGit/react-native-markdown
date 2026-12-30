import type { TokenizerObject } from 'marked';

import { STRIKETHROUGH_MARKER } from '@/core/constants/parser.constants';

export const inlineTokenizer: TokenizerObject = {
  // A single tilde is a range or "about" sign in "7.9~11.6 mm", not strikethrough.
  // Returning false falls back to marked's own tokenizer.
  del(src) {
    return src.startsWith(STRIKETHROUGH_MARKER) ? false : undefined;
  },
};

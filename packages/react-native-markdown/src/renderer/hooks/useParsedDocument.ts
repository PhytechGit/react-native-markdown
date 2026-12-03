import { useMemo } from 'react';

import { createIncrementalParser, type MarkdownDocument, type ParseOptions } from '@/core';
import { createDocumentParser } from '@/core/parse';

export const useParsedDocument = (
  source: string,
  options: ParseOptions,
  isStreaming: boolean,
): MarkdownDocument => {
  const streamParser = useMemo(() => createIncrementalParser(options), [options]);
  const documentParser = useMemo(() => createDocumentParser(options), [options]);
  return useMemo(
    () => (isStreaming ? streamParser : documentParser).parse(source),
    [source, isStreaming, streamParser, documentParser],
  );
};

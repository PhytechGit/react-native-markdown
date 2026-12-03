'use client';

import { useCallback, useEffect, useState } from 'react';

import { COPY_FEEDBACK_MS } from '@/constants/live.constants';
import { copyText } from '@/utils/clipboard.utils';

export const useCopyFeedback = () => {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) {
      return undefined;
    }
    const timer = setTimeout(() => setIsCopied(false), COPY_FEEDBACK_MS);
    return () => clearTimeout(timer);
  }, [isCopied]);

  const copy = useCallback((text: string) => {
    copyText(text);
    setIsCopied(true);
  }, []);

  return { isCopied, copy };
};

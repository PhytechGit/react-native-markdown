import { useCallback, useEffect, useRef, useState } from 'react';

import { COPY_FEEDBACK_DURATION_MS } from '@/renderer/constants/renderer.constants';

export const useCopyFeedback = (onCopy: () => void) => {
  const [isCopied, setIsCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) {
        clearTimeout(timer.current);
      }
    },
    [],
  );

  const copy = useCallback(() => {
    onCopy();
    setIsCopied(true);
    if (timer.current) {
      clearTimeout(timer.current);
    }
    timer.current = setTimeout(() => setIsCopied(false), COPY_FEEDBACK_DURATION_MS);
  }, [onCopy]);

  return { isCopied, copy };
};

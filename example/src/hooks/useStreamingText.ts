import { useCallback, useEffect, useState } from 'react';

import { STREAM_CHUNK_SIZE, STREAM_INTERVAL_MS } from '~/constants/demos.constants';

export const useStreamingText = (fullText: string, isEnabled: boolean) => {
  const [length, setLength] = useState(isEnabled ? 0 : fullText.length);

  useEffect(() => {
    setLength(isEnabled ? 0 : fullText.length);
  }, [fullText, isEnabled]);

  useEffect(() => {
    if (!isEnabled || length >= fullText.length) {
      return undefined;
    }
    const timer = setTimeout(
      () => setLength((current) => current + STREAM_CHUNK_SIZE),
      STREAM_INTERVAL_MS,
    );
    return () => clearTimeout(timer);
  }, [fullText, isEnabled, length]);

  const restart = useCallback(() => setLength(0), []);

  return {
    text: fullText.slice(0, length),
    isStreaming: isEnabled && length < fullText.length,
    restart,
  };
};

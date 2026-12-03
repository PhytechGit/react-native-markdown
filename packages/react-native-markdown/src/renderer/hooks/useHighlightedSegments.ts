import { useMemo } from 'react';

import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import type { CodeSegment } from '@/renderer/typescript/codeSegments.types';
import { getCodeStyleGroups, toCodeSegments } from '@/renderer/utils/code.utils';

export const useHighlightedSegments = (
  code: string,
  language: string | null,
): CodeSegment[] | null => {
  const { highlighter, theme } = useMarkdownContext();
  const groups = useMemo(() => getCodeStyleGroups(theme.code), [theme.code]);
  return useMemo(() => {
    const lines = highlighter?.(code, language);
    return lines ? toCodeSegments(lines, groups) : null;
  }, [highlighter, code, language, groups]);
};

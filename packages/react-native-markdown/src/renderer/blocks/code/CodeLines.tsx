import { Text } from 'react-native';

import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import type { CodeSegment } from '@/renderer/typescript/codeSegments.types';

interface CodeLinesProps {
  segments: CodeSegment[];
}

export const CodeLines = ({ segments }: CodeLinesProps) => {
  const { codeTokenStyles } = useMarkdownContext();
  return segments.map((segment, index) =>
    segment.kind === null ? (
      segment.content
    ) : (
      // biome-ignore lint/suspicious/noArrayIndexKey: code segments are identified only by position
      <Text key={index} style={codeTokenStyles[segment.kind]}>
        {segment.content}
      </Text>
    ),
  );
};

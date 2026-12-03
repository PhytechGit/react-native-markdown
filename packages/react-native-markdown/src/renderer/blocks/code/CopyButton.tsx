import { useCallback } from 'react';
import { Pressable, Text } from 'react-native';

import { useCopyFeedback } from '@/renderer/hooks/useCopyFeedback';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';

interface CopyButtonProps {
  code: string;
  language: string | null;
  onCodeCopy: (code: string, language: string | null) => void;
}

export const CopyButton = ({ code, language, onCodeCopy }: CopyButtonProps) => {
  const { styles, labels } = useMarkdownContext();
  const onCopy = useCallback(() => onCodeCopy(code, language), [code, language, onCodeCopy]);
  const { isCopied, copy } = useCopyFeedback(onCopy);
  return (
    <Pressable
      accessibilityRole="button"
      hitSlop={8}
      onPress={copy}
      style={styles.codeBlockCopyButton}
    >
      <Text style={styles.codeBlockCopyText}>{isCopied ? labels.copied : labels.copy}</Text>
    </Pressable>
  );
};

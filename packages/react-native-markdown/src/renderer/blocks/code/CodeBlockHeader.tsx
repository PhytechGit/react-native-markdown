import { Text, View } from 'react-native';

import { CopyButton } from '@/renderer/blocks/code/CopyButton';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';

interface CodeBlockHeaderProps {
  code: string;
  language: string | null;
}

export const CodeBlockHeader = ({ code, language }: CodeBlockHeaderProps) => {
  const { styles, callbacks } = useMarkdownContext();
  const { onCodeCopy } = callbacks;
  return (
    <View style={styles.codeBlockHeader}>
      <Text style={styles.codeBlockLanguage}>{language ?? ''}</Text>
      {onCodeCopy ? <CopyButton code={code} language={language} onCodeCopy={onCodeCopy} /> : null}
    </View>
  );
};

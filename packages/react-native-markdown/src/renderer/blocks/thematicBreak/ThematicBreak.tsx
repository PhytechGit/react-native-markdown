import { View } from 'react-native';

import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';

export const ThematicBreak = () => {
  const { styles } = useMarkdownContext();
  return <View accessibilityRole="none" style={styles.thematicBreak} />;
};

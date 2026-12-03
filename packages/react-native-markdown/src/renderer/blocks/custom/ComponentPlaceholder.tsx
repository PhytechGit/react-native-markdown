import { Animated } from 'react-native';

import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { usePulse } from '@/renderer/hooks/usePulse';

export const ComponentPlaceholder = () => {
  const { styles } = useMarkdownContext();
  const opacity = usePulse();
  return (
    <Animated.View
      accessible
      accessibilityRole="progressbar"
      style={[styles.componentPlaceholder, { opacity }]}
    />
  );
};

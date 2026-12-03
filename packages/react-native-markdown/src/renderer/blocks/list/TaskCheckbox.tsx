import { Pressable, Text, View } from 'react-native';

import { TASK_CHECKMARK } from '@/renderer/constants/renderer.constants';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';

interface TaskCheckboxProps {
  checked: boolean;
  taskIndex: number;
}

export const TaskCheckbox = ({ checked, taskIndex }: TaskCheckboxProps) => {
  const { styles, callbacks } = useMarkdownContext();
  const { onTaskToggle } = callbacks;
  const box = (
    <View style={[styles.taskCheckbox, checked && styles.taskCheckboxChecked]}>
      {checked ? <Text style={styles.taskCheckmark}>{TASK_CHECKMARK}</Text> : null}
    </View>
  );
  if (!onTaskToggle) {
    return (
      <View accessibilityRole="checkbox" accessibilityState={{ checked }}>
        {box}
      </View>
    );
  }
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      hitSlop={8}
      onPress={() => onTaskToggle(taskIndex, !checked)}
    >
      {box}
    </Pressable>
  );
};

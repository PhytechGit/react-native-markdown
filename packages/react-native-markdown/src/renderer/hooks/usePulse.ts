import { useEffect, useRef } from 'react';
import { Animated, Easing, Platform } from 'react-native';

import {
  PLACEHOLDER_PULSE_DURATION_MS,
  PLACEHOLDER_PULSE_MIN_OPACITY,
} from '@/renderer/constants/renderer.constants';

const createFade = (value: Animated.Value, toValue: number) =>
  Animated.timing(value, {
    toValue,
    duration: PLACEHOLDER_PULSE_DURATION_MS,
    easing: Easing.inOut(Easing.ease),
    useNativeDriver: Platform.OS !== 'web',
  });

export const usePulse = (): Animated.Value => {
  const opacity = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        createFade(opacity, PLACEHOLDER_PULSE_MIN_OPACITY),
        createFade(opacity, 1),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);
  return opacity;
};

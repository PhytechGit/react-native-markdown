import { useEffect } from 'react';
import { Platform } from 'react-native';

import { IS_REEL, REEL_STEPS } from '~/constants/reel.constants';
import type { Playground } from '~/hooks/usePlayground';
import type { ReelPlatform } from '~/typescript/demo.types';

const REEL_PLATFORM: ReelPlatform =
  Platform.OS === 'ios' || Platform.OS === 'android' ? Platform.OS : 'web';

export const useReel = ({ setDemoId, setScheme }: Playground) => {
  useEffect(() => {
    if (!IS_REEL) {
      return undefined;
    }
    const timers = REEL_STEPS.map((step) =>
      setTimeout(() => {
        setScheme(step.schemes[REEL_PLATFORM]);
        setDemoId(step.demoId);
      }, step.atMs),
    );
    return () => timers.forEach(clearTimeout);
  }, [setDemoId, setScheme]);
};

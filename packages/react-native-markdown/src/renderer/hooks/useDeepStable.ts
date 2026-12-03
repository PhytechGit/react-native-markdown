import { useRef } from 'react';

import { isDeepEqual } from '@/renderer/utils/equality.utils';

export const useDeepStable = <T>(value: T): T => {
  const stable = useRef(value);
  if (!isDeepEqual(stable.current, value)) {
    stable.current = value;
  }
  return stable.current;
};

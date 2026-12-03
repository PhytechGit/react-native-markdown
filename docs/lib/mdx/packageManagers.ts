import convert from 'npm-to-yarn';

import { PACKAGE_MANAGERS } from '@/constants/mdx.constants';

export const packageManagers = PACKAGE_MANAGERS.map((name) => ({
  name,
  command: (command: string) => convert(command, name),
}));

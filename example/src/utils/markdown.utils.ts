import { TASK_MARKER_PATTERN } from '~/constants/demos.constants';

export const toggleTask = (source: string, taskIndex: number, checked: boolean): string => {
  let index = -1;
  return source.replace(TASK_MARKER_PATTERN, (match, prefix: string) => {
    index += 1;
    return index === taskIndex ? `${prefix}[${checked ? 'x' : ' '}]` : match;
  });
};

import { Linking } from 'react-native';

import { ANCHOR_PREFIX } from '@/renderer/constants/renderer.constants';
import type { LinkPressInfo, MarkdownCallbacks } from '@/renderer/typescript/config.types';
import { scrollToAnchor } from '@/renderer/utils/anchor.utils';

export const isAnchorLink = (url: string) => url.startsWith(ANCHOR_PREFIX);

export const toAnchor = (url: string) => {
  const anchor = url.slice(ANCHOR_PREFIX.length);
  try {
    return decodeURIComponent(anchor);
  } catch {
    return anchor;
  }
};

export const openAnchor = (anchor: string, onAnchorPress: MarkdownCallbacks['onAnchorPress']) => {
  onAnchorPress?.(anchor);
  scrollToAnchor(anchor);
};

export const openLink = (
  url: string,
  info: LinkPressInfo,
  { onLinkPress, onAnchorPress }: Pick<MarkdownCallbacks, 'onLinkPress' | 'onAnchorPress'>,
) => {
  if (!url || onLinkPress?.(url, info) === false) {
    return;
  }
  if (isAnchorLink(url)) {
    openAnchor(toAnchor(url), onAnchorPress);
    return;
  }
  Linking.openURL(url).catch(() => undefined);
};

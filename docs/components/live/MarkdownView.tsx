'use client';

import { Markdown } from '@phytech/react-native-markdown';

import { useSiteColorScheme } from '@/hooks/useSiteColorScheme';
import type { MarkdownViewProps } from '@/typescript/live.types';
import { copyText } from '@/utils/clipboard.utils';
import { MARKDOWN_COMPONENTS } from '~/components/markdownComponents';

export default function MarkdownView({ source, scheme, ...config }: MarkdownViewProps) {
  const colorScheme = useSiteColorScheme(scheme);
  return (
    <Markdown
      colorScheme={colorScheme}
      components={MARKDOWN_COMPONENTS}
      onCodeCopy={copyText}
      selectable
      {...config}
    >
      {source}
    </Markdown>
  );
}

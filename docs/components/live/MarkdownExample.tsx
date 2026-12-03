import { Tab, Tabs } from 'fumadocs-ui/components/tabs';

import { LiveMarkdown } from '@/components/live/LiveMarkdown';
import { PlaygroundLink } from '@/components/live/PlaygroundLink';
import { StreamingMarkdown } from '@/components/live/StreamingMarkdown';
import { EXAMPLE_TABS } from '@/constants/live.constants';
import type { MarkdownExampleProps } from '@/typescript/live.types';

const getScheme = ({ dark, light }: MarkdownExampleProps) =>
  dark ? 'dark' : light ? 'light' : undefined;

export function MarkdownExample(props: MarkdownExampleProps) {
  const { source, rtl, streaming, children } = props;
  const Preview = streaming ? StreamingMarkdown : LiveMarkdown;
  return (
    <Tabs items={[...EXAMPLE_TABS]} className="not-prose">
      <Tab value={EXAMPLE_TABS[0]} className="relative bg-preview! p-5! pt-9!">
        <PlaygroundLink source={source} className="absolute top-1 end-3" />
        <Preview source={source} direction={rtl ? 'rtl' : 'auto'} scheme={getScheme(props)} />
      </Tab>
      <Tab value={EXAMPLE_TABS[1]}>{children}</Tab>
    </Tabs>
  );
}

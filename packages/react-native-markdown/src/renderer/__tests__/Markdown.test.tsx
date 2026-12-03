import { fireEvent, render, screen } from '@testing-library/react-native';
import { Linking, Text } from 'react-native';

import { GITHUB_LIGHT, ONE_DARK } from '@/renderer/constants/codeThemes.constants';
import { Markdown } from '@/renderer/Markdown';
import { MarkdownProvider } from '@/renderer/MarkdownProvider';
import type { ComponentRenderProps } from '@/renderer/typescript/components.types';
import { defineComponent } from '@/renderer/utils/components.utils';

interface ChartProps {
  title: string;
}

const ChartRender = ({ props, onAction, children }: ComponentRenderProps<ChartProps>) => (
  <Text onPress={() => onAction('select', { title: props.title })}>
    chart:{props.title}
    {children}
  </Text>
);

const ThrowingRender = (): never => {
  throw new Error('boom');
};

const components = {
  chart: defineComponent<ChartProps>({ render: ChartRender }),
  broken: defineComponent({ render: ThrowingRender }),
};

describe('<Markdown>', () => {
  beforeEach(() => {
    jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it('renders headings, paragraphs and inline formatting', async () => {
    await render(<Markdown>{'# Title\n\nHello **bold** and `code`'}</Markdown>);
    expect(screen.getByRole('header', { name: 'Title' })).toBeOnTheScreen();
    expect(screen.getByText(/Hello/)).toBeOnTheScreen();
    expect(screen.getByText('bold')).toBeOnTheScreen();
  });

  it('opens links by default and lets onLinkPress cancel', async () => {
    const onLinkPress = jest.fn().mockReturnValueOnce(false).mockReturnValueOnce(undefined);
    await render(<Markdown onLinkPress={onLinkPress}>{'[Docs](https://x.com "Title")'}</Markdown>);
    const link = screen.getByRole('link', { name: 'Docs' });

    await fireEvent.press(link);
    expect(onLinkPress).toHaveBeenCalledWith('https://x.com', { title: 'Title', text: 'Docs' });
    expect(Linking.openURL).not.toHaveBeenCalled();

    await fireEvent.press(link);
    expect(Linking.openURL).toHaveBeenCalledWith('https://x.com');
  });

  it('never opens unsafe urls', async () => {
    await render(<Markdown>{'[x](javascript:alert(1))'}</Markdown>);
    await fireEvent.press(screen.getByRole('link', { name: 'x' }));
    expect(Linking.openURL).not.toHaveBeenCalled();
  });

  it('renders ordered lists from their start number', async () => {
    await render(<Markdown>{'3. three\n4. four'}</Markdown>);
    expect(screen.getByText('3.')).toBeOnTheScreen();
    expect(screen.getByText('4.')).toBeOnTheScreen();
  });

  it('toggles task items by document index', async () => {
    const onTaskToggle = jest.fn();
    await render(<Markdown onTaskToggle={onTaskToggle}>{'- [ ] a\n- [x] b'}</Markdown>);
    const [first, second] = screen.getAllByRole('checkbox');
    await fireEvent.press(second as NonNullable<typeof second>);
    expect(onTaskToggle).toHaveBeenCalledWith(1, false);
    await fireEvent.press(first as NonNullable<typeof first>);
    expect(onTaskToggle).toHaveBeenCalledWith(0, true);
  });

  it('renders code blocks with language and copy feedback', async () => {
    const onCodeCopy = jest.fn();
    await render(
      <Markdown onCodeCopy={onCodeCopy} labels={{ copy: 'Copy', copied: 'Done' }}>
        {'```ts\nconst a = 1;\n```'}
      </Markdown>,
    );
    expect(screen.getByText('ts')).toBeOnTheScreen();
    expect(screen.getByText('const a = 1;')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Copy' }));
    expect(onCodeCopy).toHaveBeenCalledWith('const a = 1;', 'ts');
    expect(screen.getByText('Done')).toBeOnTheScreen();
  });

  it('highlights code with the active code theme', async () => {
    await render(
      <Markdown colorScheme="dark" codeThemes={{ dark: ONE_DARK }}>
        {'```js\nconst a = 1;\n```'}
      </Markdown>,
    );
    expect(screen.getByText('const')).toHaveStyle({ color: ONE_DARK.tokens.keyword.color });
    expect(screen.getByText('1')).toHaveStyle({ color: ONE_DARK.tokens.number.color });
  });

  it('uses the light code theme by default and can disable highlighting', async () => {
    await render(<Markdown colorScheme="light">{'```js\nconst a = 1;\n```'}</Markdown>);
    expect(screen.getByText('const')).toHaveStyle({ color: GITHUB_LIGHT.tokens.keyword.color });

    await render(<Markdown highlighter={false}>{'```js\nconst a = 1;\n```'}</Markdown>);
    expect(screen.getByText('const a = 1;')).toBeOnTheScreen();
  });

  it('renders tables with header and body cells', async () => {
    await render(<Markdown>{'| Name | Value |\n|-|-:|\n| a | **1** |'}</Markdown>);
    expect(screen.getByText('Name')).toBeOnTheScreen();
    expect(screen.getByText('1')).toBeOnTheScreen();
  });

  it('renders fenced components and forwards actions', async () => {
    const onComponentAction = jest.fn();
    await render(
      <Markdown components={components} onComponentAction={onComponentAction}>
        {'```chart\n{"title":"Sales"}\n```'}
      </Markdown>,
    );
    await fireEvent.press(screen.getByText(/chart:Sales/));
    expect(onComponentAction).toHaveBeenCalledWith({
      component: 'chart',
      action: 'select',
      payload: { title: 'Sales' },
    });
  });

  it('renders directive and tag components with markdown children', async () => {
    await render(
      <Markdown components={components}>
        {':::chart{title=Dir}\n**inner**\n:::\n\n<Chart title="Tag" />'}
      </Markdown>,
    );
    expect(screen.getByText(/chart:Dir/)).toBeOnTheScreen();
    expect(screen.getByText('inner')).toBeOnTheScreen();
    expect(screen.getByText(/chart:Tag/)).toBeOnTheScreen();
  });

  it('shows a placeholder while a component block is still streaming', async () => {
    await render(
      <Markdown components={components} streaming>
        {'```chart\n{"title":'}
      </Markdown>,
    );
    expect(screen.getByRole('progressbar')).toBeOnTheScreen();
  });

  it('treats an unclosed component block as final once streaming ends', async () => {
    await render(<Markdown components={components}>{'```chart\n{"title":"Done"}'}</Markdown>);
    expect(screen.getByText(/chart:Done/)).toBeOnTheScreen();
  });

  it('repairs partial markdown while streaming', async () => {
    await render(<Markdown streaming>{'Hello **wor'}</Markdown>);
    expect(screen.getByText('wor')).toHaveStyle({ fontWeight: '600' });
  });

  it('keeps rendering correctly as streamed text grows', async () => {
    const { rerender } = await render(<Markdown streaming>{'# Title\n\nfirst'}</Markdown>);
    await rerender(<Markdown streaming>{'# Title\n\nfirst para\n\n- item'}</Markdown>);
    expect(screen.getByRole('header', { name: 'Title' })).toBeOnTheScreen();
    expect(screen.getByText('first para')).toBeOnTheScreen();
    expect(screen.getByText('item')).toBeOnTheScreen();
  });

  it('falls back to a code block on invalid props or render errors', async () => {
    await render(
      <Markdown components={components}>{'```chart\n{oops\n```\n\n```broken\n{}\n```'}</Markdown>,
    );
    expect(screen.getByText('{oops')).toBeOnTheScreen();
    expect(screen.getByText('{}')).toBeOnTheScreen();
  });

  it('supports block renderer overrides with access to the default', async () => {
    await render(
      <Markdown
        renderers={{
          heading: ({ node, renderDefault }) =>
            node.depth === 1 ? <Text>custom heading</Text> : renderDefault(),
        }}
      >
        {'# One\n\n## Two'}
      </Markdown>,
    );
    expect(screen.getByText('custom heading')).toBeOnTheScreen();
    expect(screen.getByRole('header', { name: 'Two' })).toBeOnTheScreen();
  });

  it('reads shared config from MarkdownProvider', async () => {
    const onLinkPress = jest.fn().mockReturnValue(false);
    await render(
      <MarkdownProvider onLinkPress={onLinkPress}>
        <Markdown>{'[a](https://a.com)'}</Markdown>
      </MarkdownProvider>,
    );
    await fireEvent.press(screen.getByRole('link', { name: 'a' }));
    expect(onLinkPress).toHaveBeenCalled();
  });
});

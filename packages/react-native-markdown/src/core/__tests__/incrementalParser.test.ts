import { parseMarkdown } from '@/core/parse';
import { createIncrementalParser } from '@/core/streaming/incrementalParser';

const DOCUMENT = `# Report

Intro with **bold**, a [link](https://x.com) and \`code\`.

## Plots

- [x] North
- [ ] South
  - nested

| Plot | Value |
|:--|--:|
| A | 1 |
| B | 2 |

> quote line
> continued

\`\`\`ts
const a = 1;
\`\`\`

:::callout{tone=info}
Inside **directive**
:::

## Plots

Final paragraph.
`;

const streamInChunks = (source: string, chunkSize: number) => {
  const parser = createIncrementalParser();
  let document = parser.parse('');
  for (let end = chunkSize; end < source.length + chunkSize; end += chunkSize) {
    document = parser.parse(source.slice(0, end));
  }
  return document;
};

describe('createIncrementalParser', () => {
  it.each([1, 3, 17, 64])('matches a full parse when streamed in chunks of %i', (chunkSize) => {
    expect(streamInChunks(DOCUMENT, chunkSize)).toEqual(parseMarkdown(DOCUMENT));
  });

  it('keeps settled blocks as the same objects between chunks', () => {
    const parser = createIncrementalParser();
    const first = parser.parse('# Title\n\nPara one.\n\nPara');
    const second = parser.parse('# Title\n\nPara one.\n\nPara two **bold');
    expect(second.blocks[0]).toBe(first.blocks[0]);
    expect(second.blocks[1]).toBe(first.blocks[1]);
    expect(second.blocks[2]).toMatchObject({
      type: 'paragraph',
      children: [{ type: 'text', value: 'Para two ' }, { type: 'strong' }],
    });
  });

  it('keeps keys and slugs consistent across settled and open blocks', () => {
    const parser = createIncrementalParser();
    parser.parse('## A\n\ntext\n\n## A');
    const document = parser.parse('## A\n\ntext\n\n## A\n\nmore');
    expect(document.blocks.map((block) => block.key)).toEqual(['0', '1', '2', '3']);
    expect(document.blocks[2]).toMatchObject({ type: 'heading', slug: 'a-1' });
  });

  it('starts over when the source is not an append', () => {
    const parser = createIncrementalParser();
    parser.parse('# One\n\nfirst');
    expect(parser.parse('# Two').blocks).toEqual(parseMarkdown('# Two').blocks);
  });

  it('hides a table header until the separator arrives', () => {
    const parser = createIncrementalParser();
    expect(parser.parse('Intro\n\n| a | b |').blocks.map((block) => block.type)).toEqual([
      'paragraph',
    ]);
    expect(parser.parse('Intro\n\n| a | b |\n|---|---|').blocks.map((block) => block.type)).toEqual(
      ['paragraph', 'table'],
    );
  });

  it('does not duplicate content when the stream uses Windows line endings', () => {
    const source = 'l1\r\nl2\r\nl3\r\nl4\r\n\r\nsecond\r\n\r\nthird\r\n';
    expect(streamInChunks(source, 1).blocks).toEqual(parseMarkdown(source).blocks);
  });

  it('resolves references to link definitions that were already settled', () => {
    const source = '[docs]: https://x.com\n\nSee [docs].\n\nAgain [docs].\n';
    expect(streamInChunks(source, 1)).toEqual(parseMarkdown(source));
  });

  it('keeps a loose ordered list together while the next number streams in', () => {
    const source = '1. one\n2. two\n\n3. three\n';
    expect(streamInChunks(source, 1)).toEqual(parseMarkdown(source));
  });

  it('does not settle a paragraph whose next line looked like a directive', () => {
    const source = ':::\n:::https://x.com';
    expect(streamInChunks(source, 8)).toEqual(parseMarkdown(source));
  });

  it('returns the same document for the same source', () => {
    const parser = createIncrementalParser();
    const first = parser.parse('# A\n\ntext');
    expect(parser.parse('# A\n\ntext')).toBe(first);
  });
});

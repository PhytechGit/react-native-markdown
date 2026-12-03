import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  replaceTypeTables,
  stripFrontmatter,
  stripPreviewMeta,
  stripVisualOnly,
  toLlmsMarkdown,
} from '../llmsText.utils.ts';

describe('replaceTypeTables', () => {
  it('turns a TypeTable into a Markdown table', () => {
    const source = `Intro

<TypeTable
  type={{
    gfm: { type: 'boolean', default: 'true', description: 'Enables GFM | tables.' },
    children: { type: "string", required: true, description: "The source {braces} are fine." },
  }}
/>

Outro`;
    assert.equal(
      replaceTypeTables(source),
      `Intro

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| \`gfm\` | \`boolean\` | \`true\` | Enables GFM \\| tables. |
| \`children\` (required) | \`string\` |  | The source {braces} are fine. |

Outro`,
    );
  });

  it('leaves text without tables untouched', () => {
    assert.equal(replaceTypeTables('No tables here.'), 'No tables here.');
  });
});

describe('stripPreviewMeta', () => {
  it('removes preview flags from markdown fences only', () => {
    assert.equal(stripPreviewMeta('```md preview rtl\n# Hi\n```'), '```md\n# Hi\n```');
    assert.equal(stripPreviewMeta('````md preview\n```'), '````md\n```');
    assert.equal(stripPreviewMeta('```ts preview\n```'), '```ts preview\n```');
  });
});

describe('stripFrontmatter', () => {
  it('removes leading frontmatter only', () => {
    assert.equal(stripFrontmatter('---\ntitle: A\n---\n\nBody\n\n---\n'), 'Body\n\n---\n');
    assert.equal(stripFrontmatter('Body'), 'Body');
  });
});

describe('toLlmsMarkdown', () => {
  it('applies every transform', () => {
    const source = '```md preview\nx\n```\n\n<TypeTable type={{ a: { type: "number" } }} />';
    assert.equal(
      toLlmsMarkdown(source),
      '```md\nx\n```\n\n| Prop | Type | Default | Description |\n| --- | --- | --- | --- |\n| `a` | `number` |  |  |',
    );
  });
});

describe('stripVisualOnly', () => {
  it('removes chart components and keeps the text around them', () => {
    assert.equal(
      stripVisualOnly('Intro\n\n<BenchmarkHighlights />\n\n<BenchmarkChart id="parse" />\n\nEnd'),
      'Intro\n\nEnd',
    );
  });
});

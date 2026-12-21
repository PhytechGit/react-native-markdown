import * as fc from 'fast-check';

import { SAFE_URL_PROTOCOLS, URL_PROTOCOL_PATTERN } from '@/core/constants/parser.constants';
import { convertLatex } from '@/core/math/latex';
import { parseMarkdown } from '@/core/parse';
import { createIncrementalParser } from '@/core/streaming/incrementalParser';
import { repairMarkdown } from '@/core/streaming/repair';

const MARKDOWN_PIECES = [
  '#',
  ' ',
  '\n',
  '\t',
  '*',
  '_',
  '~',
  '`',
  '```',
  '[',
  ']',
  '(',
  ')',
  '!',
  '|',
  '-',
  ':',
  ':::',
  '$',
  '$$',
  '\\',
  '>',
  '<',
  '^',
  '{',
  '}',
  '1.',
  'a',
  'word',
  'שלום',
  'https://x.com',
];

const UNSAFE_SCHEMES = [
  'javascript:',
  'JaVaScRiPt:',
  ' javascript:',
  'java\tscript:',
  'java\nscript:',
  'data:',
  'vbscript:',
  'file:',
  'myapp:',
];

const markdown = fc.string({ unit: fc.constantFrom(...MARKDOWN_PIECES), maxLength: 120 });

const collectUrls = (node: unknown, urls: string[] = []): string[] => {
  if (Array.isArray(node)) {
    for (const child of node) {
      collectUrls(child, urls);
    }
  } else if (typeof node === 'object' && node !== null) {
    for (const [key, value] of Object.entries(node)) {
      if (key === 'url' && typeof value === 'string') {
        urls.push(value);
      } else {
        collectUrls(value, urls);
      }
    }
  }
  return urls;
};

const MAX_IGNORED_CHAR_CODE = 0x20;

// Browsers ignore ASCII whitespace and control characters inside a scheme, so `java\tscript:` still runs.
const stripIgnoredChars = (url: string) =>
  [...url].filter((char) => char.charCodeAt(0) > MAX_IGNORED_CHAR_CODE).join('');

const isSafeUrl = (url: string) => {
  const protocol = URL_PROTOCOL_PATTERN.exec(stripIgnoredChars(url))?.[1];
  return protocol === undefined || SAFE_URL_PROTOCOLS.has(protocol.toLowerCase());
};

const streamInChunks = (source: string, chunkSizes: number[]) => {
  const parser = createIncrementalParser();
  let end = 0;
  parser.parse('');
  for (const size of chunkSizes) {
    end = Math.min(source.length, end + size);
    parser.parse(source.slice(0, end));
  }
  return parser.parse(source);
};

describe('fuzzing', () => {
  it('parses any input without throwing', () => {
    fc.assert(
      fc.property(markdown, (source) => {
        parseMarkdown(source);
      }),
      { numRuns: 1000 },
    );
  });

  it('repairs any partial input without throwing', () => {
    fc.assert(
      fc.property(markdown, (source) => {
        repairMarkdown(source);
      }),
      { numRuns: 1000 },
    );
  });

  it('converts any LaTeX without throwing', () => {
    fc.assert(
      fc.property(markdown, (source) => {
        convertLatex(source);
      }),
      { numRuns: 1000 },
    );
  });

  it('never keeps a link or image with an unsafe scheme', () => {
    const link = fc
      .tuple(
        fc.constantFrom('', '!'),
        fc.constantFrom(...UNSAFE_SCHEMES),
        fc.string({ maxLength: 10 }),
      )
      .map(([bang, scheme, rest]) => `${bang}[x](${scheme}${rest})`);
    fc.assert(
      fc.property(markdown, link, markdown, (before, unsafe, after) => {
        const urls = collectUrls(parseMarkdown(`${before}${unsafe}${after}`));
        expect(urls.filter((url) => !isSafeUrl(url))).toEqual([]);
      }),
      { numRuns: 1000 },
    );
  });

  it('gives the same result however the stream is chunked', () => {
    fc.assert(
      fc.property(
        markdown,
        fc.array(fc.integer({ min: 1, max: 12 }), { maxLength: 40 }),
        (source, sizes) => {
          expect(streamInChunks(source, sizes)).toEqual(createIncrementalParser().parse(source));
        },
      ),
      { numRuns: 500 },
    );
  });
});

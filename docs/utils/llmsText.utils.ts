import JSON5 from 'json5';

import {
  COMPARISON_COLUMNS,
  FEATURE_MATRIX,
  FEATURE_STATUS_SYMBOLS,
} from '../constants/comparison.constants.ts';
import { featureMatrixToMarkdown } from './comparison.utils.ts';

interface TypeTableRow {
  type?: string;
  default?: string;
  description?: string;
  required?: boolean;
}

const TYPE_TABLE_TAG = '<TypeTable';
const TYPE_PROP = 'type={';
const SELF_CLOSING_END = '/>';
const PREVIEW_FENCE_PATTERN = /^([ \t]*`{3,}(?:md|markdown|mdx))[ \t]+preview\b[^\n]*$/gm;
const FRONTMATTER_PATTERN = /^---\n[\s\S]*?\n---\n+/;
const VISUAL_ONLY_PATTERN = /^<Benchmark(?:Chart|Highlights)\b[^\n]*\/>\n*/gm;
const FEATURE_MATRIX_TAG = /^<FeatureMatrix\s*\/>$/m;
const TABLE_HEADER = '| Prop | Type | Default | Description |\n| --- | --- | --- | --- |';

const findClosingBrace = (text: string, openIndex: number): number => {
  let depth = 0;
  let quote: string | null = null;
  for (let index = openIndex; index < text.length; index += 1) {
    const char = text[index];
    if (quote) {
      if (char === '\\') {
        index += 1;
      } else if (char === quote) {
        quote = null;
      }
      continue;
    }
    if (char === '"' || char === "'" || char === '`') {
      quote = char;
    } else if (char === '{') {
      depth += 1;
    } else if (char === '}') {
      depth -= 1;
      if (depth === 0) {
        return index;
      }
    }
  }
  return -1;
};

const escapeCell = (value: string | undefined) =>
  (value ?? '').replace(/[\\|]/g, '\\$&').replace(/\n+/g, ' ');

const toCode = (value: string | undefined) => (value ? `\`${escapeCell(value)}\`` : '');

const toTableRow = ([name, row]: [string, TypeTableRow]) =>
  `| \`${name}\`${row.required ? ' (required)' : ''} | ${toCode(row.type)} | ${toCode(row.default)} | ${escapeCell(row.description)} |`;

export const typeTableToMarkdown = (rows: Record<string, TypeTableRow>): string =>
  [TABLE_HEADER, ...Object.entries(rows).map(toTableRow)].join('\n');

export const replaceTypeTables = (text: string): string => {
  let output = '';
  let cursor = 0;
  while (cursor < text.length) {
    const tagStart = text.indexOf(TYPE_TABLE_TAG, cursor);
    const propStart = tagStart === -1 ? -1 : text.indexOf(TYPE_PROP, tagStart);
    const braceStart = propStart === -1 ? -1 : propStart + TYPE_PROP.length - 1;
    const braceEnd = braceStart === -1 ? -1 : findClosingBrace(text, braceStart);
    const tagEnd = braceEnd === -1 ? -1 : text.indexOf(SELF_CLOSING_END, braceEnd);
    if (tagEnd === -1) {
      output += text.slice(cursor);
      break;
    }
    const rows = JSON5.parse<Record<string, TypeTableRow>>(text.slice(braceStart + 1, braceEnd));
    output += text.slice(cursor, tagStart) + typeTableToMarkdown(rows);
    cursor = tagEnd + SELF_CLOSING_END.length;
  }
  return output;
};

export const stripPreviewMeta = (text: string): string => text.replace(PREVIEW_FENCE_PATTERN, '$1');

export const stripFrontmatter = (text: string): string => text.replace(FRONTMATTER_PATTERN, '');

export const replaceFeatureMatrix = (text: string): string =>
  text.replace(FEATURE_MATRIX_TAG, () =>
    featureMatrixToMarkdown(COMPARISON_COLUMNS, FEATURE_MATRIX, FEATURE_STATUS_SYMBOLS),
  );

export const stripVisualOnly = (text: string): string => text.replace(VISUAL_ONLY_PATTERN, '');

export const toLlmsMarkdown = (text: string): string =>
  replaceFeatureMatrix(
    stripVisualOnly(stripPreviewMeta(replaceTypeTables(stripFrontmatter(text)))),
  );

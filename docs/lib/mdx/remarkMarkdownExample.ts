import type { Code, Root } from 'mdast';
import type { MdxJsxAttribute, MdxJsxFlowElement } from 'mdast-util-mdx-jsx';
import { visit } from 'unist-util-visit';

import {
  MARKDOWN_EXAMPLE_COMPONENT,
  PREVIEW_BOOLEAN_FLAGS,
  PREVIEW_LANGUAGES,
  PREVIEW_META_FLAG,
} from '@/constants/mdx.constants';

const attribute = (name: string, value: string | null): MdxJsxAttribute => ({
  type: 'mdxJsxAttribute',
  name,
  value,
});

const getMetaWords = (meta: string | null | undefined) => (meta ?? '').split(/\s+/).filter(Boolean);

const isPreviewBlock = (node: Code) =>
  PREVIEW_LANGUAGES.includes(node.lang ?? '') && getMetaWords(node.meta).includes(PREVIEW_META_FLAG);

const toExampleElement = (node: Code): MdxJsxFlowElement => {
  const flags = getMetaWords(node.meta).filter((word) => PREVIEW_BOOLEAN_FLAGS.includes(word));
  const sourceBlock: Code = { type: 'code', lang: 'md', meta: null, value: node.value };
  return {
    type: 'mdxJsxFlowElement',
    name: MARKDOWN_EXAMPLE_COMPONENT,
    attributes: [attribute('source', node.value), ...flags.map((flag) => attribute(flag, null))],
    children: [sourceBlock],
  };
};

export const remarkMarkdownExample = () => (tree: Root) => {
  visit(tree, 'code', (node, index, parent) => {
    if (!parent || index === undefined || !isPreviewBlock(node)) {
      return;
    }
    parent.children[index] = toExampleElement(node);
  });
};

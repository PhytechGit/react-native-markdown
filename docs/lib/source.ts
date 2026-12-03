import { llms, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { applyMdxPreset } from 'fumadocs-mdx/config';
import { defineDocs } from 'fumadocs-mdx/macro';

import { PACKAGE_MANAGER_TAB_ID } from '@/constants/mdx.constants';
import { packageManagers } from '@/lib/mdx/packageManagers';
import { remarkMarkdownExample } from '@/lib/mdx/remarkMarkdownExample';
import { docsRoute } from '@/lib/shared';
import { toLlmsMarkdown } from '@/utils/llmsText.utils';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema,
    mdxOptions: applyMdxPreset({
      remarkPlugins: (plugins) => [remarkMarkdownExample, ...plugins],
      remarkNpmOptions: { persist: { id: PACKAGE_MANAGER_TAB_ID }, packageManagers },
    }),
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

export const source = loader({
  baseUrl: docsRoute,
  source: docs.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
});

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${toLlmsMarkdown(await page.data.getText('raw'))}`,
});

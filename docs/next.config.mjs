import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

const WEB_EXTENSIONS = [
  '.web.tsx',
  '.web.ts',
  '.web.js',
  '.tsx',
  '.ts',
  '.jsx',
  '.js',
  '.mjs',
  '.json',
];

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  transpilePackages: ['@phytech/react-native-markdown', 'react-native-web'],
  turbopack: {
    resolveAlias: {
      'react-native': 'react-native-web',
      '~/*': '../example/src/*',
    },
    resolveExtensions: WEB_EXTENSIONS,
  },
  async rewrites() {
    return [
      { source: '/docs/:path*.md', destination: '/llms.mdx/docs/:path*.md' },
      { source: '/docs/:path*.txt', destination: '/llms.mdx/docs/:path*.txt' },
    ];
  },
};

export default withMDX(config);

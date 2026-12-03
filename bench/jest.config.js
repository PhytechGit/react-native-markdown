// Libraries shipped as untranspiled ESM, JSX or TypeScript that Jest must run through Babel.
const TRANSFORMED = [
  '(jest-)?react-native(-[a-z-]+)?',
  '@react-native(-community)?',
  '@jsamr',
  'marked',
  'github-slugger',
];

module.exports = {
  preset: '@react-native/jest-preset',
  setupFiles: ['<rootDir>/jest.setup.js'],
  testMatch: ['<rootDir>/src/**/*.bench.ts?(x)'],
  transformIgnorePatterns: [`node_modules/(?!(${TRANSFORMED.join('|')})/)`],
  testTimeout: 60 * 60 * 1000,
};

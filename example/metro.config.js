const path = require('node:path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

const librarySource = path.resolve(__dirname, '../packages/react-native-markdown/src');
const exampleSource = path.resolve(__dirname, 'src');
const libraryName = '@phytech/react-native-markdown';

const resolveAlias = (context, moduleName) => {
  if (moduleName === libraryName) {
    return path.join(librarySource, 'index.ts');
  }
  if (moduleName.startsWith('@/') && context.originModulePath.startsWith(librarySource)) {
    return path.join(librarySource, moduleName.slice(2));
  }
  if (moduleName.startsWith('~/')) {
    return path.join(exampleSource, moduleName.slice(2));
  }
  return null;
};

config.resolver.resolveRequest = (context, moduleName, platform) => {
  const aliased = resolveAlias(context, moduleName);
  return context.resolveRequest(context, aliased ?? moduleName, platform);
};

module.exports = config;

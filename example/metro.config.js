const path = require('path');

const { getDefaultConfig } = require('expo/metro-config');
const { withNativewind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

// Los componentes se usan directo del registro: un cambio se ve al guardar
config.watchFolders = [
  ...(config.watchFolders ?? []),
  path.resolve(__dirname, '../registry'),
];

config.resolver.nodeModulesPaths = [path.resolve(__dirname, 'node_modules')];

module.exports = withNativewind(config, { inlineRem: 16 });

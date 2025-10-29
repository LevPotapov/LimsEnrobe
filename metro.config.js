const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

const fs = require('fs');
const path = require('path');
const exclusionList = require('metro-config/src/defaults/exclusionList');

const rnwPath = fs.realpathSync(
  path.resolve(require.resolve('react-native-windows/package.json'), '..'),
);

const config = {
  watchFolders: [path.resolve(__dirname, '..', 'node_modules')],
  resolver: {
    blockList: exclusionList([
      new RegExp(
        `${path.resolve(__dirname, 'windows').replace(/[/\\]/g, '/')}.*`,
      ),
      new RegExp(`${rnwPath}/build/.*`),
      new RegExp(`${rnwPath}/target/.*`),
      /.*\.ProjectImports\.zip/,
    ]),
    sourceExts: ['jsx', 'js', 'ts', 'tsx', 'json', 'scss', 'sass'],
    extraNodeModules: {
      fs: require.resolve('@dr.pogodin/react-native-fs'),
      assert: require.resolve('assert/'),
      path: require.resolve('path-browserify'),
      stream: require.resolve('stream-browserify'),
      constants: require.resolve('constants-browserify'),
      crypto: require.resolve('crypto-browserify'),
      buffer: require.resolve('buffer/'),
      '@babel/runtime': path.resolve(
        __dirname,
        'node_modules',
        '@babel',
        'runtime',
      ),
    },
    resolveRequest: (context, moduleName, platform) => {
      if (moduleName === 'crypto') {
        return {
          type: 'sourceFile',
          filePath: require.resolve('crypto-browserify'),
        };
      }
      if (moduleName === 'events') {
        return {
          type: 'sourceFile',
          filePath: require.resolve('events/'),
        };
      }
      if (moduleName === 'buffer') {
        return {
          type: 'sourceFile',
          filePath: require.resolve('buffer/'),
        };
      }
      if (moduleName.startsWith('@babel/runtime')) {
        return {
          type: 'sourceFile',
          filePath: require.resolve(moduleName),
        };
      }
      return context.resolveRequest(context, moduleName, platform);
    },
  },
  transformer: {
    babelTransformerPath: require.resolve('react-native-sass-transformer'),
    getTransformOptions: async () => ({
      transform: {
        experimentalImportSupport: false,
        inlineRequires: true,
      },
    }),
    unstable_allowRequireContext: true,
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);

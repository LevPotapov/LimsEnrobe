const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

const fs = require('fs');
const path = require('path');
const exclusionList = require('metro-config/src/defaults/exclusionList');

// react-native-windows root
const rnwPath = fs.realpathSync(
  path.resolve(require.resolve('react-native-windows/package.json'), '..'),
);

// Optional parent node_modules (exists in monorepos)
const parentNodeModules = path.resolve(__dirname, '..', 'node_modules');

const config = {
  // Avoid watching a non-existent parent node_modules (prevents ENOENT)
  watchFolders: fs.existsSync(parentNodeModules) ? [parentNodeModules] : [],
  resolver: {
    blockList: exclusionList([
      // Exclude local Windows build artifacts
      new RegExp(
        `${path.resolve(__dirname, 'windows').replace(/[/\\]/g, '/')}.*`,
      ),
      // Exclude RNW build/target
      new RegExp(`${rnwPath}/build/.*`),
      new RegExp(`${rnwPath}/target/.*`),
      /.*\.ProjectImports\.zip/,
      // Explicitly exclude parent node_modules to prevent watcher errors
      new RegExp(`${parentNodeModules.replace(/[/\\]/g, '/')}.*`),
    ]),
    sourceExts: ['jsx', 'js', 'ts', 'tsx', 'json', 'scss', 'sass'],
    // Polyfills for Node core modules used by libs (xlsx-populate, etc.)
    extraNodeModules: {
      fs: require.resolve('@dr.pogodin/react-native-fs'),
      assert: require.resolve('assert/'),
      path: require.resolve('path-browserify'),
      stream: require.resolve('stream-browserify'),
      constants: require.resolve('constants-browserify'),
      crypto: require.resolve('crypto-browserify'),
      buffer: require.resolve('buffer/'),
      events: require.resolve('events/'),
      '@babel/runtime': path.resolve(
        __dirname,
        'node_modules',
        '@babel',
        'runtime',
      ),
    },
    // Force-resolve some modules as source files (Metro compatibility)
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

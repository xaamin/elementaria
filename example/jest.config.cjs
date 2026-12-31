const path = require('node:path');

const expoPreset = require('jest-expo/jest-preset');

const registry = path.resolve(__dirname, '../registry');

const shared = {
  rootDir: __dirname,
  roots: [__dirname, registry],
  clearMocks: true,
  transformIgnorePatterns: expoPreset.transformIgnorePatterns.map((pattern) =>
    pattern.replace(
      '(?!(.pnpm|',
      '(?!(@gluestack-ui|@legendapp|@shopify/flash-list|nativewind|react-native-css|.pnpm|',
    ),
  ),
  moduleNameMapper: {
    '^@/components/(.*)$': `${registry}/components/$1`,
    '^@/(.*)$': '<rootDir>/$1',
  },
};

module.exports = {
  passWithNoTests: false,
  maxWorkers: '50%',
  projects: [
    {
      ...shared,
      displayName: 'native',
      preset: 'jest-expo',
      setupFiles: [
        '<rootDir>/testing/setupNative.ts',
        '<rootDir>/testing/setupReanimated.ts',
      ],
      testMatch: ['**/*.test.ts', '**/*.test.tsx'],
    },
    {
      ...shared,
      displayName: 'web',
      preset: 'jest-expo/web',
      setupFiles: [
        '<rootDir>/testing/setupWeb.ts',
        '<rootDir>/testing/setupReanimated.ts',
      ],
      testMatch: ['**/*.test.web.ts', '**/*.test.web.tsx'],
    },
  ],
};

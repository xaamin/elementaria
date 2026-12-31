// Se ejecuta desde la raíz del repositorio (`npm run lint`), para revisar
// también los componentes de registry/
const parser = require('@typescript-eslint/parser');

const message =
  'Los componentes de components/ui usan exports nombrados, no export default.';

module.exports = [
  {
    ignores: [
      '**/node_modules/**',
      'example/.expo/**',
      'example/dist/**',
      'registry/components/z/**',
    ],
  },
  {
    files: ['**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'],
    linterOptions: { noInlineConfig: true },
    languageOptions: {
      parser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      curly: ['error', 'all'],
      'no-nested-ternary': 'error',
    },
  },
  {
    files: ['registry/components/ui/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-syntax': [
        'error',
        { selector: 'ExportDefaultDeclaration', message },
        { selector: "ExportSpecifier[exported.name='default']", message },
      ],
    },
  },
  {
    files: ['**/*.{cjs,cts}'],
    languageOptions: { sourceType: 'commonjs' },
  },
];

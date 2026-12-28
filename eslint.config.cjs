const ts = require('typescript-eslint');

module.exports = [
  { ignores: ['dist/**', 'coverage/**', '.next/**', '**/resources/**'] },
  {
    files: ['**/*.{js,jsx,ts,tsx,cjs,mjs}'],
    languageOptions: { parser: ts.parser, parserOptions: { ecmaFeatures: { jsx: true } } },
    plugins: { '@typescript-eslint': ts.plugin },
    rules: {
      ...ts.plugin.configs.recommended.rules,
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      '@typescript-eslint/no-shadow': 'error',
      '@typescript-eslint/no-namespace': 'off',
      '@typescript-eslint/no-inferrable-types': 'off',
    },
  },
  { files: ['**/*.cjs'], rules: { '@typescript-eslint/no-require-imports': 'off' } },
];
module.exports.push({
  files: ['src/**/*.{ts,tsx,js,jsx}'],
  ignores: ['src/components/ui/**', 'src/components/lifeos/**'],
  rules: {
    'no-restricted-imports': [
      'error',
      { patterns: [{ regex: '(^|/)components/ui(/|$)', message: 'Import UI qua @/components/lifeos' }] },
    ],
  },
});

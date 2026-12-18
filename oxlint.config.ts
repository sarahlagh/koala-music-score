import { defineConfig } from 'oxlint';

export default defineConfig({
  plugins: ['eslint', 'typescript', 'oxc', 'react', 'vitest', 'import'],

  jsPlugins: ['eslint-plugin-lingui'],

  ignorePatterns: [
    'dist/**',
    'android/**',
    'ios/**',
    'playwright-report/**',
    'test-results/**',
    'blob-report/**',
    'src/locales/**',
    'src-tauri/**',
  ],

  rules: {
    'lingui/t-call-in-function': 'error',
    'lingui/no-single-tag-to-translate': 'warn',
    'lingui/no-single-variables-to-translate': 'warn',
    'lingui/no-trans-inside-trans': 'warn',
    'lingui/no-expression-in-message': 'warn',

    'typescript/no-explicit-any': 'error',

    'no-restricted-imports': [
      'error',
      {
        patterns: [
          {
            group: ['@@/*/**'],
            message: 'Import from tests forbidden',
          },
          {
            group: ['**/test/**'],
            message: 'Import from tests forbidden',
          },
          {
            group: ['../../**'],
            message: 'Avoid deep relative imports; use aliases',
          },
          {
            group: ['@/features/*/**'],
            message: 'Import from feature public API only',
          },
          {
            group: ['**/features/*/**'],
            message: 'Import from feature public API only',
          },
        ],
      },
    ],
  },

  overrides: [
    {
      files: ['test/**'],
      rules: {
        'typescript-eslint/no-explicit-any': 'off',
        'no-restricted-imports': 'off',
      },
    },
  ],
});

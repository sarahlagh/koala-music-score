import css from '@eslint/css';
import ionic from '@ionic/eslint-config/recommended.js';
import vitest from '@vitest/eslint-plugin';
import pluginLingui from 'eslint-plugin-lingui';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig } from 'eslint/config';
import globals from 'globals';

export default defineConfig([
  {
    ignores: [
      'dist/**',
      'android/**',
      'ios/**',
      'playwright-report/**',
      'test-results/**',
      'blob-report/**',
      'src/locales/**',
    ],
  },
  ionic,
  {
    files: ['**/*.{ts,tsx}'],
    extends: [reactHooks.configs.flat.recommended, reactRefresh.configs.vite, pluginLingui.configs['flat/recommended']],
    languageOptions: {
      globals: globals.browser,
    },

    rules: {
      'no-console': 'off',
      'no-debugger': 'warn',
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
              group: ['../../*'],
              message: 'Avoid deep relative imports; use aliases',
            },
          ],
        },
      ],
    },
  },

  {
    files: ['test/**/*.{js,ts,jsx,tsx}', '**/*.{test,spec}.{js,ts,jsx,tsx}'],
    plugins: {
      vitest,
    },
    extends: [vitest.configs.recommended],
  },

  {
    files: ['**/*.css'],
    plugins: {
      css,
    },
    language: 'css/css',
    extends: ['css/recommended'],
  },
]);

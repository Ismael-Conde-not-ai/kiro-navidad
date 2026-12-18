import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import { defineConfig, globalIgnores } from 'eslint/config';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

// Enforces the rules in .kiro/steering/seguridad.md for application code.
const securityRules = {
  'no-eval': 'error',
  'no-implied-eval': 'error',
  'no-new-func': 'error',
  'no-console': 'error',
  'no-restricted-globals': [
    'error',
    { name: 'fetch', message: 'Card data must not leave the device.' },
    { name: 'XMLHttpRequest', message: 'Card data must not leave the device.' },
    { name: 'WebSocket', message: 'Card data must not leave the device.' },
  ],
  'no-restricted-syntax': [
    'error',
    {
      selector: "JSXAttribute[name.name='dangerouslySetInnerHTML']",
      message: 'Render user content as JSX text.',
    },
    {
      selector: "JSXAttribute[name.name='style']",
      message: 'Inline styles would require relaxing the style-src CSP.',
    },
    {
      selector: 'MemberExpression[property.name=/^(innerHTML|outerHTML|insertAdjacentHTML)$/]',
      message: 'Do not inject HTML.',
    },
    {
      selector: "MemberExpression[object.name='document'][property.name=/^write(ln)?$/]",
      message: 'Do not inject HTML.',
    },
    {
      selector: "MemberExpression[object.name='navigator'][property.name='sendBeacon']",
      message: 'Card data must not leave the device.',
    },
  ],
};

export default defineConfig([
  globalIgnores(['dist', 'coverage', 'playwright-report', 'test-results']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [js.configs.recommended, tseslint.configs.recommended],
    languageOptions: {
      ecmaVersion: 2023,
      globals: globals.browser,
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    extends: [reactHooks.configs.flat.recommended],
    rules: securityRules,
  },
  {
    files: ['*.config.{js,ts}', 'tests/**/*.ts'],
    languageOptions: { globals: globals.node },
  },
  prettier,
]);

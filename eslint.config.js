const globals = require('globals')
const react = require('eslint-plugin-react')
const tsPlugin = require('@typescript-eslint/eslint-plugin')
const tsPluginParser = require('@typescript-eslint/parser')
const reactHooksPlugin = require('eslint-plugin-react-hooks')
const securityPlugin = require('eslint-plugin-security')
const reactRefresh = require('eslint-plugin-react-refresh')

/** @type {import('eslint').Linter.Config} */
module.exports = {
  files: ['**/*.{js,jsx,mjs,cjs,ts,tsx}'],
  plugins: {
    react,
    '@typescript-eslint': tsPlugin,
    'react-hooks': reactHooksPlugin,
    'react-refresh': reactRefresh,
    security: securityPlugin,
  },
  languageOptions: {
    ecmaVersion: 2022,
    sourceType: 'module',
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
    },
    parser: tsPluginParser,
    globals: {
      ...globals.browser,
      ...globals.node,
      Atomics: 'readonly',
      SharedArrayBuffer: 'readonly',
    },
  },
  rules: {
    ...reactHooksPlugin.configs.recommended.rules,
    'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    'react/jsx-uses-react': 'error',
    'react/jsx-uses-vars': 'error',
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    'prefer-const': 'warn',
    'no-extra-boolean-cast': 'warn',
    'no-var': 'warn',
    'no-case-declarations': 'warn',
    'no-empty': 'warn',
    'no-empty-pattern': 'warn',
    'no-constant-condition': 'warn',
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    '@typescript-eslint/no-inferrable-types': 'warn',
    '@typescript-eslint/no-non-null-asserted-optional-chain': 'warn',
    '@typescript-eslint/ban-ts-comment': 'off',
    '@typescript-eslint/no-empty-function': 'warn',
    '@typescript-eslint/no-empty-interface': 'warn',
  },
}

/**
 * ESLint Configuration — Experiment 10
 *
 * Enforces code quality rules across the codebase.
 * Run: npm run lint
 * Fix: npm run lint:fix
 */
module.exports = {
  root: true,
  env: {
    browser: true,
    es2020: true,
    node: true,
  },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',       // Disables need to import React in every file
    'plugin:react-hooks/recommended', // Enforces Rules of Hooks
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  plugins: ['react-refresh'],
  settings: {
    react: { version: '18.2' },
  },
  rules: {
    // React
    'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    'react/prop-types': 'off', // Using JSDoc or TypeScript for types in real projects
    'react/display-name': 'warn',

    // Code quality
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    'no-console': ['warn', { allow: ['warn', 'error'] }],
    'prefer-const': 'error',
    'no-var': 'error',
    'eqeqeq': ['error', 'always'],

    // Import/export
    'no-duplicate-imports': 'error',
  },
};

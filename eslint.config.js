import js from '@eslint/js';
import globals from 'globals';

// Comments that excuse unfinished code fail lint: finish the code, or open an issue and use eslint-disable-next-line with its link
const excuseCommentTerms = [
  'todo', 'fixme', 'xxx', 'for now', 'temporary', 'temporarily', 'placeholder', 'stopgap',
  'quick fix', 'quick hack', 'hack', 'hacky', 'kludge', 'band-aid', 'good enough',
  'not implemented', 'not yet implemented'
];

export default [
  js.configs.recommended,
  {
    rules: {
      'no-warning-comments': ['error', { terms: excuseCommentTerms, location: 'anywhere' }]
    }
  },
  {
    files: ['src/**/*.js'],
    languageOptions: {
      globals: { ...globals.browser, Phaser: 'readonly', PIXI: 'readonly' }
    },
    rules: {
      'no-unused-vars': 'warn',
      eqeqeq: ['error', 'always'],
      'no-implied-eval': 'error'
    }
  },
  {
    files: ['tests/**/*.js', 'scripts/**/*.mjs', '*.config.js'],
    languageOptions: { globals: { ...globals.node, ...globals.browser } }
  },
  {
    ignores: ['node_modules/', 'dist/', 'public/', 'test-results/', 'playwright-report/']
  }
];

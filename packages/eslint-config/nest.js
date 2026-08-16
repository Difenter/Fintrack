import base from './base.js'

/** @type {import('eslint').Linter.Config[]} */
export default [
  ...base,
  {
    rules: {
      // NestJS relies heavily on empty decorator-only classes
      '@typescript-eslint/no-extraneous-class': 'off',
    },
  },
]

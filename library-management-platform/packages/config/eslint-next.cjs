/* eslint-env node */
module.exports = {
  extends: ['../../.eslintrc.cjs'],
  env: { browser: true, node: false },
  settings: {
    next: { rootDir: ['apps/*/'] }
  },
  rules: {
    'react/jsx-no-constructed-context-values': 'warn'
  }
};

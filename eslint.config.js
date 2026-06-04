const pwPlugin = require('./eslint-plugin-pw');
const tsParser = require('@typescript-eslint/parser');

module.exports = [
  {
    files: ['tests/**/*.ts', 'pages/**/*.ts'],
    languageOptions: {
      parser: tsParser
    },
    plugins: {
      'pw': pwPlugin
    },
    rules: {
      'pw/no-hardcoded-selectors': 'error',
      'pw/no-module-level-state': 'warn',
      'pw/locator-ownership': 'warn',
      'pw/no-large-inline-payloads': 'warn',
      'pw/no-direct-page-in-tests': 'warn'
    }
  }
];
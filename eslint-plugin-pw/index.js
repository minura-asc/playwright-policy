module.exports = {
  rules: {
    'no-hardcoded-selectors': require('./rules/no-hardcoded-selectors'),
    'no-module-level-state': require('./rules/no-module-level-state'),
    'locator-ownership': require('./rules/locator-ownership'),
    'no-large-inline-payloads': require('./rules/no-large-inline-payloads'),
    'no-direct-page-in-tests': require('./rules/no-direct-page-in-tests'),
  }
};

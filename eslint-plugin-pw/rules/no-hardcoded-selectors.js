module.exports = {
  meta: {
    type: 'problem',
    messages: {
      noHardcodedId: 'Avoid ID selectors. Use getByRole() or getByLabel() instead.',
      noRawClass: 'Avoid class selectors. Use data-testid or semantic selectors.'
    }
  },
  create(context) {
    return {
      CallExpression(node) {
        const isLocator = node.callee?.property?.name === 'locator';
        const arg = node.arguments?.[0]?.value;
        if (!isLocator || typeof arg !== 'string') return;

        if (arg.startsWith('#')) {
          context.report({ node, messageId: 'noHardcodedId' });
        }
        if (arg.startsWith('.')) {
          context.report({ node, messageId: 'noRawClass' });
        }
      }
    };
  }
};
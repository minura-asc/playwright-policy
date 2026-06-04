module.exports = {
  meta: {
    type: 'suggestion',
    messages: {
      locatorOwnership: 'Avoid calling page.locator() directly inside a test block. Move locators to a Page Object.'
    }
  },
  create(context) {
    function isTestBlock(node) {
      if (node.type !== 'CallExpression') return false;
      const name = node.callee?.name;
      return name === 'test' || name === 'it';
    }

    function isInsideTestCallback(node) {
      let current = node.parent;
      while (current) {
        if (
          current.type === 'ArrowFunctionExpression' ||
          current.type === 'FunctionExpression'
        ) {
          const parent = current.parent;
          if (parent && isTestBlock(parent)) return true;
        }
        current = current.parent;
      }
      return false;
    }

    return {
      CallExpression(node) {
        const isLocator = node.callee?.property?.name === 'locator';
        if (!isLocator) return;
        if (isInsideTestCallback(node)) {
          context.report({ node, messageId: 'locatorOwnership' });
        }
      }
    };
  }
};

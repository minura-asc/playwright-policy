module.exports = {
  meta: {
    type: 'suggestion',
    messages: {
      noDirectPage: 'Avoid calling page.{{ method }}() directly inside a test block. Use a Page Object instead.'
    }
  },
  create(context) {
    const BANNED = new Set(['goto', 'click', 'fill']);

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
        const method = node.callee?.property?.name;
        if (!BANNED.has(method)) return;
        if (isInsideTestCallback(node)) {
          context.report({
            node,
            messageId: 'noDirectPage',
            data: { method }
          });
        }
      }
    };
  }
};

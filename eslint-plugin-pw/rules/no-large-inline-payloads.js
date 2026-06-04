module.exports = {
  meta: {
    type: 'suggestion',
    messages: {
      tooManyFills: 'More than 8 page.fill() calls in a single test block. Extract form data to a helper or fixture.'
    }
  },
  create(context) {
    function isTestBlock(node) {
      if (node.type !== 'CallExpression') return false;
      const name = node.callee?.name;
      return name === 'test' || name === 'it';
    }

    function countFillsIn(fnNode) {
      let count = 0;
      function walk(n) {
        if (!n || typeof n !== 'object') return;
        if (
          n.type === 'CallExpression' &&
          n.callee?.property?.name === 'fill'
        ) {
          count++;
        }
        for (const key of Object.keys(n)) {
          if (key === 'parent') continue;
          const child = n[key];
          if (Array.isArray(child)) child.forEach(walk);
          else if (child && typeof child === 'object' && child.type) walk(child);
        }
      }
      walk(fnNode.body);
      return count;
    }

    return {
      CallExpression(node) {
        if (!isTestBlock(node)) return;
        const callback = node.arguments?.find(
          a => a.type === 'ArrowFunctionExpression' || a.type === 'FunctionExpression'
        );
        if (!callback) return;
        const fills = countFillsIn(callback);
        if (fills > 8) {
          context.report({ node, messageId: 'tooManyFills' });
        }
      }
    };
  }
};

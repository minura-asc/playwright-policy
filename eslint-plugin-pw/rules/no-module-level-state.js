module.exports = {
  meta: {
    type: 'problem',
    messages: {
      noModuleLevelState: 'Avoid module-level mutable state in page objects. Use instance properties instead.'
    }
  },
  create(context) {
    const filename = context.filename ?? context.getFilename?.() ?? '';
    if (!filename.includes('pages/') && !filename.includes('pages\\')) return {};

    return {
      VariableDeclaration(node) {
        if (node.kind !== 'let' && node.kind !== 'var') return;
        // Only flag top-level declarations (parent is Program)
        if (node.parent?.type !== 'Program') return;
        context.report({ node, messageId: 'noModuleLevelState' });
      }
    };
  }
};

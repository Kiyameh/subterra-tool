const SERVER_ONLY_FEATURE_IMPORT_PATTERN =
  /(?:^|\/)features\/(?:logger|error-handling)(?:\/|$)/;

/**
 * @description Advierte si un módulo `"use client"` importa logger o errores de sistema.
 */
export const noLoggerInClientRule = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Los módulos use client no pueden usar el logger ni error-handling de sistema.",
    },
    messages: {
      noLogger:
        'Un archivo "use client" no puede importar logger ni error-handling de sistema.',
    },
    schema: [],
  },
  create(context) {
    if (!hasUseClientDirective(context)) return {};

    return {
      ImportDeclaration(node) {
        if (typeof node.source.value !== "string") return;
        if (!SERVER_ONLY_FEATURE_IMPORT_PATTERN.test(node.source.value)) return;
        context.report({ node, messageId: "noLogger" });
      },
      ImportExpression(node) {
        if (node.source.type !== "Literal") return;
        if (typeof node.source.value !== "string") return;
        if (!SERVER_ONLY_FEATURE_IMPORT_PATTERN.test(node.source.value)) return;
        context.report({ node, messageId: "noLogger" });
      },
    };
  },
};

function hasUseClientDirective(context) {
  const body = context.sourceCode.ast.body;

  for (const node of body) {
    if (node.type !== "ExpressionStatement") return false;
    const { expression } = node;
    if (expression.type !== "Literal" || typeof expression.value !== "string")
      return false;
    if (expression.value === "use client") return true;
    if (expression.value === "use server") return false;
  }

  return false;
}

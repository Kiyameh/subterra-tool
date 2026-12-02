const LOGGER_IMPORT_PATTERN = /(?:^|\/)features\/logger(?:\/|$)/;

/**
 * @description Advierte si un módulo `"use client"` importa el logger de dominio.
 */
export const noLoggerInClientRule = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Los módulos use client no pueden usar el logger de dominio.",
    },
    messages: {
      noLogger:
        'Un archivo "use client" no puede importar report.event / report.anomaly.',
    },
    schema: [],
  },
  create(context) {
    if (!hasUseClientDirective(context)) return {};

    return {
      ImportDeclaration(node) {
        if (typeof node.source.value !== "string") return;
        if (!LOGGER_IMPORT_PATTERN.test(node.source.value)) return;
        context.report({ node, messageId: "noLogger" });
      },
      ImportExpression(node) {
        if (node.source.type !== "Literal") return;
        if (typeof node.source.value !== "string") return;
        if (!LOGGER_IMPORT_PATTERN.test(node.source.value)) return;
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

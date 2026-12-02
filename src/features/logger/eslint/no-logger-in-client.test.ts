import { RuleTester, type Rule } from "eslint";
import { describe, it } from "vitest";

import { noLoggerInClientRule } from "./no-logger-in-client.mjs";

const rule = noLoggerInClientRule as Rule.RuleModule;

const ruleTester = new RuleTester({
  languageOptions: {
    ecmaVersion: 2022,
    sourceType: "module",
  },
});

describe("no-logger-in-client", () => {
  it("advierte en cliente y acepta servidor", () => {
    ruleTester.run("no-logger-in-client", rule, {
      valid: [
        {
          code: `"use server";\nimport { report } from "@/features/logger/report";\n`,
        },
        {
          code: `"use server";\nimport { reportError } from "@/features/error-handling/reportError";\n`,
        },
        {
          code: `import { report } from "@/features/logger/report";\n`,
        },
        {
          code: `import { reportError } from "@/features/error-handling/reportError";\n`,
        },
      ],
      invalid: [
        {
          code: `"use client";\nimport { report } from "@/features/logger/report";\n`,
          errors: [{ messageId: "noLogger" }],
        },
        {
          code: `"use client";\nimport { SubterraError } from "@/features/error-handling/SubterraError";\n`,
          errors: [{ messageId: "noLogger" }],
        },
      ],
    });
  });
});

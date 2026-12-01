import { describe, expect, it } from "vitest";
import { z } from "zod";

import { formatZodIssueMessages, requiredEnvString } from "./env";

describe("requiredEnvString", () => {
  const schema = requiredEnvString("Falta CLAVE.");

  it("accepts a non-empty string", () => {
    expect(schema.parse(" valor ")).toBe("valor");
  });

  it("rejects missing or blank values", () => {
    expect(() => schema.parse("")).toThrow("Falta CLAVE.");
    expect(() => schema.parse(undefined)).toThrow("Falta CLAVE.");
  });
});

describe("formatZodIssueMessages", () => {
  it("joins unique issue messages", () => {
    const parsed = z
      .object({
        a: requiredEnvString("Falta A."),
        b: requiredEnvString("Falta B."),
      })
      .safeParse({ a: "", b: "" });

    if (parsed.success) throw new Error("expected validation failure");

    expect(formatZodIssueMessages(parsed.error)).toBe("Falta A. Falta B.");
  });
});

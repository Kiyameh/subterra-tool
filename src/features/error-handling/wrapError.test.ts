import { describe, expect, it } from "vitest";

import { SubterraError } from "./SubterraError";
import { wrapError } from "./wrapError";

describe("wrapError", () => {
  it("devuelve la misma instancia si ya es SubterraError", () => {
    const original = new SubterraError("env", { code: "mongodb.env" });

    expect(wrapError(original)).toBe(original);
  });

  it("envuelve un Error nativo sin mutarlo", () => {
    const original = new Error("mongoose timeout");
    const originalStack = original.stack;
    const wrapped = wrapError(original);

    expect(wrapped).toBeInstanceOf(SubterraError);
    expect(wrapped).not.toBe(original);
    expect(wrapped.message).toBe("mongoose timeout");
    expect(wrapped.cause).toBe(original);
    expect(original.message).toBe("mongoose timeout");
    expect(original.name).toBe("Error");
    expect(original.stack).toBe(originalStack);
  });

  it("envuelve un valor que no es Error", () => {
    const wrapped = wrapError("boom");

    expect(wrapped).toBeInstanceOf(SubterraError);
    expect(wrapped.message).toBe("boom");
    expect(wrapped.cause).toBe("boom");
  });
});

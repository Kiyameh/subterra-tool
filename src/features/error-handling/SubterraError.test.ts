import { describe, expect, it } from "vitest";

import { SYSTEM_ERROR_CODES } from "./error-handling.config";
import { SubterraError } from "./SubterraError";

describe("SubterraError", () => {
  it("lleva mensaje, name y code opcional", () => {
    const error = new SubterraError("Falta MONGODB_URI.", {
      code: SYSTEM_ERROR_CODES.mongodbEnv,
    });

    expect(error).toBeInstanceOf(Error);
    expect(error.name).toBe("SubterraError");
    expect(error.message).toBe("Falta MONGODB_URI.");
    expect(error.code).toBe("mongodb.env");
  });

  it("acepta cause nativo", () => {
    const cause = new Error("mongoose");
    const error = new SubterraError("Fallo de sistema.", { cause });

    expect(error.cause).toBe(cause);
    expect(error.code).toBeUndefined();
  });
});

import { describe, expect, it } from "vitest";

import { sessionUserLabel } from "./session-user-label";

describe("sessionUserLabel", () => {
  it("prefers display name with email, then fallbacks", () => {
    expect(
      sessionUserLabel({
        uid: "1",
        displayName: "Ada",
        email: "ada@example.com",
      }),
    ).toBe("Ada (ada@example.com)");
    expect(
      sessionUserLabel({ uid: "1", displayName: "Ada", email: null }),
    ).toBe("Ada");
    expect(
      sessionUserLabel({
        uid: "1",
        displayName: null,
        email: "ada@example.com",
      }),
    ).toBe("ada@example.com");
    expect(sessionUserLabel({ uid: "1", displayName: null, email: null })).toBe(
      "Cuenta",
    );
  });
});

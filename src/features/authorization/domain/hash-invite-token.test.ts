import { describe, expect, it } from "vitest";

import { hashInviteToken } from "./hash-invite-token";

describe("hashInviteToken", () => {
  it("devuelve un digest hex estable y distinto del token", () => {
    const hash = hashInviteToken("secret");
    expect(hash).toBe(hashInviteToken("secret"));
    expect(hash).not.toBe("secret");
    expect(hash).toMatch(/^[a-f0-9]{64}$/);
  });
});

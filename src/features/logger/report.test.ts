import { afterEach, describe, expect, expectTypeOf, it, vi } from "vitest";

import { emit } from "./emit";
import { report } from "./report";

vi.mock("./emit", () => ({
  emit: vi.fn(),
}));

const emitMock = vi.mocked(emit);

afterEach(() => {
  emitMock.mockReset();
});

describe("report", () => {
  it("emite event con nombre y metadata", () => {
    report.event("auth.session.created", { uid: "uid-1" });

    expect(emitMock).toHaveBeenCalledTimes(1);
    expect(emitMock).toHaveBeenCalledWith({
      level: "event",
      name: "auth.session.created",
      data: { uid: "uid-1" },
    });
  });

  it("emite anomaly con nombre y metadata", () => {
    report.anomaly("auth.session.create_failed", { reason: "expired_token" });

    expect(emitMock).toHaveBeenCalledWith({
      level: "anomaly",
      name: "auth.session.create_failed",
      data: { reason: "expired_token" },
    });
  });

  it("no expone report.error", () => {
    expect(report).not.toHaveProperty("error");
    expectTypeOf(report).not.toHaveProperty("error");
  });
});

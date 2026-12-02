import { afterEach, describe, expect, it, vi } from "vitest";

import { emit } from "@/features/logger/emit";

import { reportError } from "./reportError";
import { SubterraError } from "./SubterraError";

vi.mock("@/features/logger/emit", () => ({
  emit: vi.fn(),
}));

const emitMock = vi.mocked(emit);

afterEach(() => {
  emitMock.mockReset();
  vi.restoreAllMocks();
});

describe("reportError", () => {
  it("envuelve, emite una vez y no llama a console.error", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const original = new Error("mongoose timeout");

    const reported = reportError(original);

    expect(reported).toBeInstanceOf(SubterraError);
    expect(reported.message).toBe("mongoose timeout");
    expect(reported.cause).toBe(original);
    expect(emitMock).toHaveBeenCalledTimes(1);
    expect(emitMock).toHaveBeenCalledWith({
      level: "error",
      error: reported,
    });
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it("no reenvuelve un SubterraError", () => {
    const original = new SubterraError("Falta MONGODB_URI.", {
      code: "mongodb.env",
    });

    const reported = reportError(original);

    expect(reported).toBe(original);
    expect(emitMock).toHaveBeenCalledWith({
      level: "error",
      error: original,
    });
  });
});

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { emit } from "./emit";

const FIXED_NOW = "2026-01-15T12:00:00.000Z";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(FIXED_NOW));
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("emit", () => {
  it("escribe un JSON por llamada en console.log", () => {
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    emit({
      level: "event",
      name: "auth.session.created",
      data: { uid: "uid-1" },
    });

    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(JSON.parse(String(logSpy.mock.calls[0]?.[0]))).toEqual({
      level: "event",
      name: "auth.session.created",
      data: { uid: "uid-1" },
      at: FIXED_NOW,
    });
  });

  it("serializa Error en el record de nivel error", () => {
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    const failure = new Error("fallo de sistema");

    emit({ level: "error", error: failure });

    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(JSON.parse(String(logSpy.mock.calls[0]?.[0]))).toEqual({
      level: "error",
      at: FIXED_NOW,
      error: {
        name: "Error",
        message: "fallo de sistema",
        stack: failure.stack,
      },
    });
  });

  it("incluye code y no serializa cause", () => {
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    const cause = new Error("mongoose");
    const failure = new Error("Falta MONGODB_URI.", { cause });
    Object.assign(failure, { code: "mongodb.env" });

    emit({ level: "error", error: failure });

    const payload = JSON.parse(String(logSpy.mock.calls[0]?.[0])) as {
      error: Record<string, unknown>;
    };

    expect(payload.error).toEqual({
      name: "Error",
      message: "Falta MONGODB_URI.",
      stack: failure.stack,
      code: "mongodb.env",
    });
    expect(payload.error).not.toHaveProperty("cause");
  });
});

import { afterEach, describe, expect, it, vi } from "vitest";

import { reportError } from "@/features/error-handling/reportError";

import { onRequestError } from "./instrumentation";

vi.mock("@/features/error-handling/reportError", () => ({
  reportError: vi.fn(),
}));

const reportErrorMock = vi.mocked(reportError);

afterEach(() => {
  reportErrorMock.mockReset();
});

describe("onRequestError", () => {
  it("delega en reportError y no relanza", async () => {
    const error = new Error("uncaught");

    await expect(onRequestError(error)).resolves.toBeUndefined();
    expect(reportErrorMock).toHaveBeenCalledTimes(1);
    expect(reportErrorMock).toHaveBeenCalledWith(error);
  });
});

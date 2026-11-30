import { afterEach, describe, expect, it, vi } from "vitest";

import { pingMongodb } from "./mongodb-connect";
import { MongodbEnvError } from "./mongodb-env";
import { pingDatabase } from "./ping-database";

vi.mock("./mongodb-connect", () => ({
  pingMongodb: vi.fn(),
}));

const pingMongodbMock = vi.mocked(pingMongodb);
const idle = { status: "idle" } as const;
const emptyForm = new FormData();

afterEach(() => {
  pingMongodbMock.mockReset();
});

describe("pingDatabase", () => {
  it("returns the database name used by this environment", async () => {
    pingMongodbMock.mockResolvedValue("desarrollo");

    await expect(pingDatabase(idle, emptyForm)).resolves.toEqual({
      status: "ok",
      databaseName: "desarrollo",
    });
  });

  it("returns a visible configuration error without swallowing it", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    pingMongodbMock.mockRejectedValue(
      new MongodbEnvError("Falta MONGODB_URI."),
    );

    await expect(pingDatabase(idle, emptyForm)).resolves.toEqual({
      status: "error",
      message: "Falta MONGODB_URI.",
    });
    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it("hides connection details when Atlas is unreachable", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    pingMongodbMock.mockRejectedValue(
      new Error("querySrv ENOTFOUND cluster.mongodb.net"),
    );

    await expect(pingDatabase(idle, emptyForm)).resolves.toEqual({
      status: "error",
      message: "No se pudo conectar a la base de datos.",
    });
    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });
});

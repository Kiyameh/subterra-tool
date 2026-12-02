import { afterEach, describe, expect, it, vi } from "vitest";

import { SubterraError } from "@/features/error-handling/SubterraError";

import { getMongodbEnv } from "./get-mongodb-env";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("getMongodbEnv", () => {
  it("returns uri and database name from the environment", () => {
    vi.stubEnv("MONGODB_URI", "mongodb+srv://user:pass@cluster.mongodb.net/");
    vi.stubEnv("MONGODB_DB", "desarrollo");

    expect(getMongodbEnv()).toEqual({
      uri: "mongodb+srv://user:pass@cluster.mongodb.net/",
      databaseName: "desarrollo",
    });
  });

  it("fails when the uri or database name is missing", () => {
    vi.stubEnv("MONGODB_URI", "");
    vi.stubEnv("MONGODB_DB", "");

    expect(() => getMongodbEnv()).toThrow(SubterraError);
    expect(() => getMongodbEnv()).toThrow(/MONGODB_URI/);
    expect(() => getMongodbEnv()).toThrow(/MONGODB_DB/);
  });

  it("fails when Mongo env vars are unset", () => {
    vi.stubEnv("MONGODB_URI", undefined as unknown as string);
    vi.stubEnv("MONGODB_DB", undefined as unknown as string);
    delete process.env.MONGODB_URI;
    delete process.env.MONGODB_DB;

    expect(() => getMongodbEnv()).toThrow("Falta MONGODB_URI.");
    expect(() => getMongodbEnv()).toThrow("Falta MONGODB_DB.");
  });

  it("fails when the uri is not a mongodb connection string", () => {
    vi.stubEnv("MONGODB_URI", "https://example.com");
    vi.stubEnv("MONGODB_DB", "desarrollo");

    expect(() => getMongodbEnv()).toThrow(
      "MONGODB_URI debe ser mongodb:// o mongodb+srv://.",
    );
  });
});

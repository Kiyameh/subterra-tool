import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import mongoose from "mongoose";

vi.mock("mongoose", () => {
  const command = vi.fn();
  const connect = vi.fn();
  const db = { command, databaseName: "desarrollo" };

  return {
    default: {
      connect,
      connection: { db },
    },
  };
});

import { connectToMongodb } from "./connect-to-mongodb";
import { resetConnectionCache } from "./connection-cache";

const connect = vi.mocked(mongoose.connect);

beforeEach(() => {
  resetConnectionCache();
  connect.mockReset();
  connect.mockResolvedValue(mongoose);
  vi.stubEnv("MONGODB_URI", "mongodb+srv://user:pass@cluster.mongodb.net/");
  vi.stubEnv("MONGODB_DB", "desarrollo");
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("connectToMongodb", () => {
  it("connects with the database name from this environment", async () => {
    await connectToMongodb();

    expect(connect).toHaveBeenCalledWith(
      "mongodb+srv://user:pass@cluster.mongodb.net/",
      { dbName: "desarrollo" },
    );
  });

  it("reuses the in-flight connection promise", async () => {
    await connectToMongodb();
    await connectToMongodb();

    expect(connect).toHaveBeenCalledTimes(1);
  });
});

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

import {
  connectToMongodb,
  pingMongodb,
  resetMongodbConnectionCache,
} from "./mongodb-connect";

const connect = vi.mocked(mongoose.connect);
const command = vi.mocked(mongoose.connection.db!.command);

beforeEach(() => {
  resetMongodbConnectionCache();
  connect.mockReset();
  command.mockReset();
  connect.mockResolvedValue(mongoose);
  command.mockResolvedValue({ ok: 1 });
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

describe("pingMongodb", () => {
  it("pings and returns the selected database name", async () => {
    await expect(pingMongodb()).resolves.toBe("desarrollo");
    expect(command).toHaveBeenCalledWith({ ping: 1 });
  });
});

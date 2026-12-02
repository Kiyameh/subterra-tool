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

import { resetConnectionCache } from "../connection/connection-cache";
import { pingMongodb } from "./ping-mongodb";

const connect = vi.mocked(mongoose.connect);
const command = vi.mocked(mongoose.connection.db!.command);

beforeEach(() => {
  resetConnectionCache();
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

describe("pingMongodb", () => {
  it("pings and returns the selected database name", async () => {
    await expect(pingMongodb()).resolves.toBe("desarrollo");
    expect(command).toHaveBeenCalledWith({ ping: 1 });
  });
});

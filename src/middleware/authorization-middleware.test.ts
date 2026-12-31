import assert from "node:assert/strict";
import { afterEach, describe, test } from "node:test";
import express from "express";
import request from "supertest";

import authorizationMiddleware from "./authorization-middleware.ts";

function createTestApp() {
  const app = express();
  app.use(authorizationMiddleware);
  app.get("/protected", (_request, response) => {
    response.status(200).json({ ok: true });
  });
  return app;
}

describe("authorizationMiddleware", () => {
  const originalUserIds = process.env.APPLICATION_USER_IDS;

  afterEach(() => {
    if (originalUserIds === undefined) {
      delete process.env.APPLICATION_USER_IDS;
    } else {
      process.env.APPLICATION_USER_IDS = originalUserIds;
    }
  });

  test("rejects missing header when APPLICATION_USER_IDS is unset", async () => {
    delete process.env.APPLICATION_USER_IDS;
    const response = await request(createTestApp()).get("/protected");
    assert.equal(response.status, 401);
    assert.equal(response.get("Cache-Control"), "no-store");
  });

  test("rejects empty header when APPLICATION_USER_IDS is empty or whitespace", async () => {
    process.env.APPLICATION_USER_IDS = " , , ";
    const response = await request(createTestApp())
      .get("/protected")
      .set("application-user-id", "");
    assert.equal(response.status, 401);
  });

  test("allows trimmed matching id and rejects unknown id", async () => {
    process.env.APPLICATION_USER_IDS = " app-one , app-two ";

    const allowed = await request(createTestApp())
      .get("/protected")
      .set("application-user-id", "app-two");
    assert.equal(allowed.status, 200);

    const rejected = await request(createTestApp())
      .get("/protected")
      .set("application-user-id", "unknown-app");
    assert.equal(rejected.status, 401);
  });
});

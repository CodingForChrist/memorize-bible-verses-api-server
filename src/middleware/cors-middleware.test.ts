import assert from "node:assert/strict";
import { afterEach, describe, test } from "node:test";
import express from "express";
import request from "supertest";

import corsMiddleware from "./cors-middleware.ts";

function createTestApp() {
  const app = express();
  app.use(corsMiddleware);
  app.get("/test", (_request, response) => {
    response.status(200).json({ ok: true });
  });
  return app;
}

describe("corsMiddleware", () => {
  const originalAllowedOrigins = process.env.ALLOWED_ORIGINS;

  afterEach(() => {
    if (originalAllowedOrigins === undefined) {
      delete process.env.ALLOWED_ORIGINS;
    } else {
      process.env.ALLOWED_ORIGINS = originalAllowedOrigins;
    }
  });

  test("allows any origin when ALLOWED_ORIGINS is unset or empty", async () => {
    delete process.env.ALLOWED_ORIGINS;
    const unsetResponse = await request(createTestApp())
      .get("/test")
      .set("Origin", "https://example.com");
    assert.equal(
      unsetResponse.get("Access-Control-Allow-Origin"),
      "https://example.com",
    );

    process.env.ALLOWED_ORIGINS = " , ";
    const emptyResponse = await request(createTestApp())
      .get("/test")
      .set("Origin", "https://example.com");
    assert.equal(
      emptyResponse.get("Access-Control-Allow-Origin"),
      "https://example.com",
    );
  });

  test("echoes allowed origins and omits header for disallowed origins", async () => {
    process.env.ALLOWED_ORIGINS =
      " https://www.codingforchrist.org , http://localhost:5173 ";

    const allowedResponse = await request(createTestApp())
      .get("/test")
      .set("Origin", "https://www.codingforchrist.org");
    assert.equal(allowedResponse.status, 200);
    assert.equal(
      allowedResponse.get("Access-Control-Allow-Origin"),
      "https://www.codingforchrist.org",
    );

    const disallowedResponse = await request(createTestApp())
      .get("/test")
      .set("Origin", "https://evil.example.com");
    assert.equal(disallowedResponse.status, 200);
    assert.equal(
      disallowedResponse.get("Access-Control-Allow-Origin"),
      undefined,
    );
  });

  test("allows requests with no Origin header", async () => {
    process.env.ALLOWED_ORIGINS = "https://www.codingforchrist.org";
    const response = await request(createTestApp()).get("/test");
    assert.equal(response.status, 200);
  });
});

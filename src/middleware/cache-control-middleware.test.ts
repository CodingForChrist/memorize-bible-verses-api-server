import assert from "node:assert/strict";
import { describe, test } from "node:test";
import express from "express";
import request from "supertest";

import cacheControlMiddleware from "./cache-control-middleware.ts";

describe("cacheControlMiddleware", () => {
  test("sets private 30-day max-age header", async () => {
    const app = express();
    app.use(cacheControlMiddleware);
    app.get("/cached", (_request, response) => {
      response.status(200).json({ ok: true });
    });

    const response = await request(app).get("/cached");
    assert.equal(response.status, 200);
    assert.equal(response.get("Cache-Control"), "private, max-age=2592000");
  });
});

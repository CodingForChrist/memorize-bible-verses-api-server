import assert from "node:assert/strict";
import { beforeEach, describe, test, mock } from "node:test";
import request from "supertest";
import express from "express";

import errorMiddleware from "../middleware/error-middleware.ts";

import type { Express } from "express";

const mockSearchForVerses = mock.fn(() => Promise.resolve({ data: {} }));

mock.module("../services/api-bible/index.ts", {
  exports: {
    searchForVerses: mockSearchForVerses,
  },
});

describe("searchRouteHandler", () => {
  let app: Express;

  beforeEach(async () => {
    mockSearchForVerses.mock.resetCalls();
    const { default: searchRouteHandler } =
      await import("./search-route-handler.ts");

    app = express();
    app.get("/api/v1/bibles/:bibleId/search", searchRouteHandler);
    app.use(errorMiddleware);
  });

  test("coerces numeric query params and forwards sort to searchForVerses", async () => {
    const response = await request(app)
      .get("/api/v1/bibles/32664dc3288a28df-02/search")
      .query({
        query: "love",
        limit: "5",
        offset: "10",
        sort: "reverse-canonical",
        fuzziness: "AUTO",
      });

    assert.equal(response.status, 200);
    assert.equal(mockSearchForVerses.mock.calls.length, 1);
    assert.deepEqual(mockSearchForVerses.mock.calls[0].arguments, [
      "32664dc3288a28df-02",
      {
        query: "love",
        limit: 5,
        offset: 10,
        sort: "reverse-canonical",
        fuzziness: "AUTO",
      },
    ]);
  });

  test("returns 400 for invalid pagination or sort parameters", async () => {
    const response = await request(app)
      .get("/api/v1/bibles/32664dc3288a28df-02/search")
      .query({
        query: "love",
        limit: "0",
        offset: "-1",
        sort: "invalid",
      });

    assert.equal(response.status, 400);
    assert.equal(response.body.error, "Bad Request");
    assert.equal(mockSearchForVerses.mock.calls.length, 0);
  });
});

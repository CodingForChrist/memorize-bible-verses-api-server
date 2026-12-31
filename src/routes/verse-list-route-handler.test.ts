import assert from "node:assert/strict";
import { beforeEach, describe, test, mock } from "node:test";
import request from "supertest";
import express from "express";

import errorMiddleware from "../middleware/error-middleware.ts";

import type { Express } from "express";

const mockListVerses = mock.fn(() =>
  Promise.resolve({ data: [{ id: "GEN.1.1" }] }),
);

mock.module("../services/api-bible/index.ts", {
  exports: {
    listVerses: mockListVerses,
  },
});

describe("verseListRouteHandler", () => {
  let app: Express;

  beforeEach(async () => {
    mockListVerses.mock.resetCalls();
    const { default: verseListRouteHandler } =
      await import("./verse-list-route-handler.ts");

    app = express();
    app.get(
      "/api/v1/bibles/:bibleId/chapters/:chapterId/verses",
      verseListRouteHandler,
    );
    app.use(errorMiddleware);
  });

  test("returns 200 and forwards bibleId and chapterId", async () => {
    const response = await request(app).get(
      "/api/v1/bibles/bba9f40183526463-01/chapters/GEN.1/verses",
    );

    assert.equal(response.status, 200);
    assert.equal(mockListVerses.mock.calls.length, 1);
    assert.deepEqual(mockListVerses.mock.calls[0].arguments, [
      "bba9f40183526463-01",
      "GEN.1",
    ]);
  });

  test("returns 400 for invalid bibleId or chapterId", async () => {
    const response = await request(app).get(
      "/api/v1/bibles/1/chapters/GEN/verses",
    );

    assert.equal(response.status, 400);
    assert.equal(response.body.error, "Bad Request");
    assert.match(response.body.errorDescription, /at bibleId/);
    assert.match(response.body.errorDescription, /at chapterId/);
    assert.equal(mockListVerses.mock.calls.length, 0);
  });
});

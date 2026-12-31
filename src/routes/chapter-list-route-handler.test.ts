import assert from "node:assert/strict";
import { beforeEach, describe, test, mock } from "node:test";
import request from "supertest";
import express from "express";

import errorMiddleware from "../middleware/error-middleware.ts";

import type { Express } from "express";

const mockListChapters = mock.fn(() =>
  Promise.resolve({ data: [{ id: "GEN.1", number: "1" }] }),
);

mock.module("../services/api-bible/index.ts", {
  exports: {
    listChapters: mockListChapters,
  },
});

describe("chapterListRouteHandler", () => {
  let app: Express;

  beforeEach(async () => {
    mockListChapters.mock.resetCalls();
    const { default: chapterListRouteHandler } =
      await import("./chapter-list-route-handler.ts");

    app = express();
    app.get(
      "/api/v1/bibles/:bibleId/books/:bookId/chapters",
      chapterListRouteHandler,
    );
    app.use(errorMiddleware);
  });

  test("returns 200 and forwards bibleId and bookId", async () => {
    const response = await request(app).get(
      "/api/v1/bibles/bba9f40183526463-01/books/GEN/chapters",
    );

    assert.equal(response.status, 200);
    assert.equal(mockListChapters.mock.calls.length, 1);
    assert.deepEqual(mockListChapters.mock.calls[0].arguments, [
      "bba9f40183526463-01",
      "GEN",
    ]);
  });

  test("returns 400 for invalid bibleId or bookId", async () => {
    const response = await request(app).get(
      "/api/v1/bibles/1/books/G/chapters",
    );

    assert.equal(response.status, 400);
    assert.equal(response.body.error, "Bad Request");
    assert.match(response.body.errorDescription, /at bibleId/);
    assert.match(response.body.errorDescription, /at bookId/);
    assert.equal(mockListChapters.mock.calls.length, 0);
  });
});

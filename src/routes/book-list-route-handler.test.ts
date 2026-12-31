import assert from "node:assert/strict";
import { beforeEach, describe, test, mock } from "node:test";
import request from "supertest";
import express from "express";

import errorMiddleware from "../middleware/error-middleware.ts";

import type { Express } from "express";

const mockListBooks = mock.fn(() =>
  Promise.resolve({
    data: [
      {
        id: "GEN",
        bibleId: "32664dc3288a28df-02",
        abbreviation: "Gen",
        name: "Genesis",
        nameLong: "The First Book of Moses, Commonly Called Genesis",
      },
      {
        id: "EXO",
        bibleId: "32664dc3288a28df-02",
        abbreviation: "Exo",
        name: "Exodus",
        nameLong: "The Second Book of Moses, Commonly Called Exodus",
      },
    ],
  }),
);

mock.module("../services/api-bible/index.ts", {
  exports: {
    listBooks: mockListBooks,
  },
});

describe("bookRouteHandler", () => {
  let app: Express;

  beforeEach(async () => {
    mockListBooks.mock.resetCalls();
    const { default: bookRouteHandler } =
      await import("./book-list-route-handler.ts");

    app = express();
    app.get("/api/v1/bibles/:bibleId/books", bookRouteHandler);
    app.use(errorMiddleware);
  });

  test("should return 200 with minimal required input", async () => {
    const response = await request(app)
      .get("/api/v1/bibles/32664dc3288a28df-02/books")
      .query({});

    assert.equal(response.status, 200);
    assert.equal(Array.isArray(response.body.data), true);
    assert.equal(mockListBooks.mock.calls.length, 1);
    assert.deepEqual(mockListBooks.mock.calls[0].arguments, [
      "32664dc3288a28df-02",
      {},
    ]);

    const [firstBook] = response.body.data;
    assert.equal(firstBook.name, "Genesis");
  });

  test("should return 200 with optional input", async () => {
    const response = await request(app)
      .get("/api/v1/bibles/32664dc3288a28df-02/books")
      .query({
        includeChapters: "true",
        includeChaptersAndSections: "false",
      });

    assert.equal(response.status, 200);
    assert.equal(Array.isArray(response.body.data), true);
    assert.equal(mockListBooks.mock.calls.length, 1);
    assert.deepEqual(mockListBooks.mock.calls[0].arguments, [
      "32664dc3288a28df-02",
      {
        includeChapters: true,
        includeChaptersAndSections: false,
      },
    ]);

    const [firstBook] = response.body.data;
    assert.equal(firstBook.name, "Genesis");
  });

  test("should return 400 for invalid bible id", async () => {
    const response = await request(app).get("/api/v1/bibles/1/books").query({});

    assert.equal(response.status, 400);
    assert.equal(response.body.error, "Bad Request");
    assert.match(response.body.errorDescription, /at bibleId/);
    assert.equal(mockListBooks.mock.calls.length, 0);
  });

  test("should return 400 for invalid GET parameters", async () => {
    const response = await request(app)
      .get("/api/v1/bibles/32664dc3288a28df-02/books")
      .query({
        includeChapters: "invalid data",
        includeChaptersAndSections: "invalid data",
      });

    assert.equal(response.status, 400);
    assert.equal(response.body.error, "Bad Request");
    assert.match(response.body.errorDescription, /at includeChapters/);
    assert.match(
      response.body.errorDescription,
      /at includeChaptersAndSections/,
    );
    assert.equal(mockListBooks.mock.calls.length, 0);
  });
});

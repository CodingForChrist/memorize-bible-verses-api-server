import assert from "node:assert/strict";
import { beforeEach, describe, test, mock } from "node:test";
import request from "supertest";
import express from "express";

import errorMiddleware from "../middleware/error-middleware.ts";

import type { Express } from "express";

const mockListBibles = mock.fn(() =>
  Promise.resolve({
    data: [
      {
        id: "bba9f40183526463-01",
        name: "Berean Standard Bible",
        nameLocal: "English: Berean Standard Bible",
        abbreviation: "BSB",
        abbreviationLocal: "BSB",
        description: "Berean Standard Bible",
        descriptionLocal: "English: Berean Standard Bible",
        type: "text",
        updatedAt: "2025-10-01T02:35:46.000Z",
      },
    ],
  }),
);

mock.module("../services/api-bible/index.ts", {
  exports: {
    listBibles: mockListBibles,
  },
});

describe("bibleRouteHandler", () => {
  let app: Express;

  beforeEach(async () => {
    mockListBibles.mock.resetCalls();
    const { default: bibleRouteHandler } =
      await import("./bible-list-route-handler.ts");

    app = express();
    app.get("/api/v1/bibles", bibleRouteHandler);
    app.use(errorMiddleware);
  });

  test("should return 200 with minimal required input", async () => {
    const response = await request(app).get("/api/v1/bibles").query({});

    assert.equal(response.status, 200);
    assert.equal(Array.isArray(response.body.data), true);
    assert.equal(mockListBibles.mock.calls.length, 1);
    assert.deepEqual(mockListBibles.mock.calls[0].arguments, [{}]);

    const [firstBible] = response.body.data;
    assert.equal(firstBible.name, "Berean Standard Bible");
  });

  test("should return 200 with optional input", async () => {
    const response = await request(app)
      .get("/api/v1/bibles")
      .query({
        ids: [
          "bba9f40183526463-01",
          "de4e12af7f28f599-02",
          "b8ee27bcd1cae43a-01",
        ],
        includeFullDetails: "true",
        language: "eng",
      });

    assert.equal(response.status, 200);
    assert.equal(Array.isArray(response.body.data), true);
    assert.equal(mockListBibles.mock.calls.length, 1);
    assert.deepEqual(mockListBibles.mock.calls[0].arguments, [
      {
        ids: [
          "bba9f40183526463-01",
          "de4e12af7f28f599-02",
          "b8ee27bcd1cae43a-01",
        ],
        includeFullDetails: true,
        language: "eng",
      },
    ]);

    const [firstBible] = response.body.data;
    assert.equal(firstBible.name, "Berean Standard Bible");
  });

  test("should return 400 for invalid GET parameters", async () => {
    const response = await request(app).get("/api/v1/bibles").query({
      includeFullDetails: "invalid data",
      language: "english", // should be 3-letter code
    });

    assert.equal(response.status, 400);
    assert.equal(response.body.error, "Bad Request");
    assert.match(response.body.errorDescription, /at language/);
    assert.match(response.body.errorDescription, /at includeFullDetails/);
    assert.equal(mockListBibles.mock.calls.length, 0);
  });
});

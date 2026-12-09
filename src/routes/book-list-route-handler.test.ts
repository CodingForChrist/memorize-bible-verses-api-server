import assert from "node:assert/strict";
import { beforeEach, describe, test, mock } from "node:test";
import request from "supertest";
import express from "express";

import errorMiddleware from "../middleware/error-middleware.ts";

import type { Express } from "express";

mock.module("../services/api-bible/index.ts", {
  exports: {
    listBooks: mock.fn(() =>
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
    ),
  },
});

describe("bookRouteHandler", () => {
  let app: Express;

  beforeEach(async () => {
    const { default: bookRouteHandler } =
      await import("./book-list-route-handler.ts");

    app = express();
    app.use(express.json());
    app.get("/api/v1/bibles/:bibleId/books", bookRouteHandler);
    app.use(errorMiddleware);
  });

  test("should return 200 with minimal required input", async () => {
    const response = await request(app)
      .get("/api/v1/bibles/32664dc3288a28df-02/books")
      .query({});

    assert.equal(response.status, 200);
    assert.equal(Array.isArray(response.body.data), true);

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

    const [firstBook] = response.body.data;
    assert.equal(firstBook.name, "Genesis");
  });

  test("should return 400 for invalid bible id", async () => {
    const response = await request(app).get("/api/v1/bibles/1/books").query({});

    assert.equal(response.status, 400);
    assert.equal(response.body.error, "Bad Request");
    assert.equal(
      response.body.errorDescription,
      "✖ Too small: expected string to have >=4 characters\n  → at bibleId",
    );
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

    const expectedError = [
      '✖ Invalid option: expected one of "true"|"1"|"yes"|"on"|"y"|"enabled"|"false"|"0"|"no"|"off"|"n"|"disabled"',
      "  → at includeChapters",
      '✖ Invalid option: expected one of "true"|"1"|"yes"|"on"|"y"|"enabled"|"false"|"0"|"no"|"off"|"n"|"disabled"',
      "  → at includeChaptersAndSections",
    ].join("\n");

    assert.equal(response.body.errorDescription, expectedError);

    assert.equal(response.body.errorDescription, expectedError);
  });
});

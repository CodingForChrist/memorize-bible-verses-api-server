import assert from "node:assert/strict";
import { beforeEach, describe, test, mock } from "node:test";
import request from "supertest";
import express from "express";

import errorMiddleware from "../middleware/error-middleware.ts";

import type { Express } from "express";

const mockGetPassage = mock.fn(() =>
  Promise.resolve({
    data: {
      id: "REV.4.11",
      reference: "Revelation 4:11",
    },
  }),
);

mock.module("../services/api-bible/index.ts", {
  exports: {
    getPassage: mockGetPassage,
  },
});

describe("verseOfTheDayRouteHandler", () => {
  let app: Express;

  beforeEach(async () => {
    mockGetPassage.mock.resetCalls();
    const { default: verseOfTheDayRouteHandler } =
      await import("./verse-of-the-day-route-handler.ts");

    app = express();
    app.get(
      "/api/v1/bibles/:bibleId/verse-of-the-day",
      verseOfTheDayRouteHandler,
    );
    app.use(errorMiddleware);
  });

  test("returns 200 with verse metadata for a supported date", async () => {
    const response = await request(app)
      .get("/api/v1/bibles/bba9f40183526463-01/verse-of-the-day")
      .query({ date: "2027-01-01T00:00:00-06:00" });

    assert.equal(response.status, 200);
    assert.equal(response.body.dayOfTheYear, 1);
    assert.equal(response.body.verseReference, "Revelation 4:11");
    assert.equal(mockGetPassage.mock.calls.length, 1);
    assert.deepEqual(mockGetPassage.mock.calls[0].arguments, [
      "bba9f40183526463-01",
      "REV.4.11",
      { includeTitles: false },
    ]);
  });

  test("returns 400 for an unsupported year", async () => {
    const response = await request(app)
      .get("/api/v1/bibles/bba9f40183526463-01/verse-of-the-day")
      .query({ date: "2020-01-01T00:00:00+00:00" });

    assert.equal(response.status, 400);
    assert.equal(response.body.error, "Bad Request");
    assert.match(response.body.errorDescription, /at date/);
    assert.equal(mockGetPassage.mock.calls.length, 0);
  });

  test("returns 400 for a date without timezone offset", async () => {
    const response = await request(app)
      .get("/api/v1/bibles/bba9f40183526463-01/verse-of-the-day")
      .query({ date: "2027-01-01" });

    assert.equal(response.status, 400);
    assert.equal(response.body.error, "Bad Request");
    assert.match(response.body.errorDescription, /at date/);
    assert.equal(mockGetPassage.mock.calls.length, 0);
  });
});

import assert from "node:assert/strict";
import { beforeEach, describe, test } from "node:test";
import request from "supertest";
import express from "express";

import errorMiddleware from "../middleware/error-middleware.ts";
import verseOfTheDayVerseListRouteHandler from "./verse-of-the-day-verse-list-route-handler.ts";

import type { Express } from "express";

describe("verseOfTheDayVerseListRouteHandler", () => {
  let app: Express;

  beforeEach(() => {
    app = express();
    app.get(
      "/api/v1/verse-of-the-day/verse-list",
      verseOfTheDayVerseListRouteHandler,
    );
    app.use(errorMiddleware);
  });

  test("returns 200 with 365 verses for 2027", async () => {
    const response = await request(app)
      .get("/api/v1/verse-of-the-day/verse-list")
      .query({ year: "2027" });

    assert.equal(response.status, 200);
    assert.equal(Array.isArray(response.body), true);
    assert.equal(response.body.length, 365);
    assert.equal(response.body[0].date, "2027-01-01");
  });

  test("returns 400 for an unsupported year", async () => {
    const response = await request(app)
      .get("/api/v1/verse-of-the-day/verse-list")
      .query({ year: "2020" });

    assert.equal(response.status, 400);
    assert.equal(response.body.error, "Bad Request");
    assert.match(response.body.errorDescription, /at year/);
  });
});

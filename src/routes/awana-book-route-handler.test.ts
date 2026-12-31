import assert from "node:assert/strict";
import { beforeEach, describe, test } from "node:test";
import request from "supertest";
import express from "express";

import errorMiddleware from "../middleware/error-middleware.ts";
import awanaBookRouteHandler from "./awana-book-route-handler.ts";

import type { Express } from "express";

describe("awanaBookRouteHandler", () => {
  let app: Express;

  beforeEach(() => {
    app = express();
    app.get("/api/v1/awana-books{/:awanaBookId}", awanaBookRouteHandler);
    app.use(errorMiddleware);
  });

  test("returns all books without verses by default", async () => {
    const response = await request(app).get("/api/v1/awana-books");

    assert.equal(response.status, 200);
    assert.equal(Array.isArray(response.body), true);
    assert.ok(response.body.length >= 3);
    assert.equal("verseList" in response.body[0], false);
  });

  test("returns a single book with verses when requested", async () => {
    const bookId = "sparks-hangglider-handbook";
    const response = await request(app)
      .get(`/api/v1/awana-books/${bookId}`)
      .query({ includeVerses: "true" });

    assert.equal(response.status, 200);
    assert.equal(response.body.id, bookId);
    assert.equal(Array.isArray(response.body.verseList), true);
    assert.ok(response.body.verseList.length > 0);
  });

  test("returns 400 for an unknown awana book id", async () => {
    const response = await request(app).get("/api/v1/awana-books/unknown-book");

    assert.equal(response.status, 400);
    assert.equal(response.body.error, "Bad Request");
    assert.match(response.body.errorDescription, /at awanaBookId/);
  });
});

import assert from "node:assert/strict";
import { beforeEach, describe, test, mock } from "node:test";
import request from "supertest";
import express from "express";

import errorMiddleware from "../middleware/error-middleware.ts";

import type { Express } from "express";

const mockGetVerse = mock.fn(() =>
  Promise.resolve({
    data: {
      id: "JHN.14.6",
      orgId: "JHN.14.6",
      bookId: "JHN",
      chapterId: "JHN.14",
      bibleId: "bba9f40183526463-01",
      reference: "John 14:6",
      content:
        '<p class="b"></p><p class="m">Jesus answered, “I am the way and the truth and the life. No one comes to the Father except through Me. </p>',
      verseCount: 1,
      copyright:
        "The Holy Bible, Berean Standard Bible, BSB is produced in cooperation with Bible Hub, Discovery Bible, OpenBible.com, and the Berean Bible Translation Committee. This text of God's Word has been dedicated to the public domain",
      next: {
        id: "JHN.14.7",
        number: "7",
      },
      previous: {
        id: "JHN.14.5",
        number: "5",
      },
    },
  }),
);

mock.module("../services/api-bible/index.ts", {
  exports: {
    getVerse: mockGetVerse,
  },
});

describe("singleVerseRouteHandler", () => {
  let app: Express;

  beforeEach(async () => {
    mockGetVerse.mock.resetCalls();
    const { default: singleVerseRouteHandler } =
      await import("./single-verse-route-handler.ts");

    app = express();
    app.get(
      "/api/v1/bibles/:bibleId/verses/verse-reference",
      singleVerseRouteHandler,
    );
    app.use(errorMiddleware);
  });

  test("should return 200 with minimal required input", async () => {
    const response = await request(app)
      .get("/api/v1/bibles/bba9f40183526463-01/verses/verse-reference")
      .query({ verseReference: "John 14:6" });

    assert.equal(response.status, 200);
    assert.equal(typeof response.body.data, "object");
    assert.equal(mockGetVerse.mock.calls.length, 1);
    assert.deepEqual(mockGetVerse.mock.calls[0].arguments, [
      "bba9f40183526463-01",
      "JHN.14.6",
      {},
    ]);

    const { reference } = response.body.data;
    assert.equal(reference, "John 14:6");
  });

  test("should return 200 with optional input", async () => {
    const response = await request(app)
      .get("/api/v1/bibles/bba9f40183526463-01/verses/verse-reference")
      .query({
        verseReference: "John 14:6",
        contentType: "html",
        includeNotes: "true",
        includeTitles: "true",
        includeChapterNumbers: "true",
        includeVerseNumbers: "true",
      });

    assert.equal(response.status, 200);
    assert.equal(typeof response.body.data, "object");
    assert.equal(mockGetVerse.mock.calls.length, 1);
    assert.deepEqual(mockGetVerse.mock.calls[0].arguments, [
      "bba9f40183526463-01",
      "JHN.14.6",
      {
        contentType: "html",
        includeNotes: true,
        includeTitles: true,
        includeChapterNumbers: true,
        includeVerseNumbers: true,
      },
    ]);

    const { reference } = response.body.data;
    assert.equal(reference, "John 14:6");
  });

  test("should return 400 for invalid bible id", async () => {
    const response = await request(app)
      .get("/api/v1/bibles/1/verses/verse-reference")
      .query({ verseReference: "John 14:6" });

    assert.equal(response.status, 400);
    assert.equal(response.body.error, "Bad Request");
    assert.match(response.body.errorDescription, /at bibleId/);
    assert.equal(mockGetVerse.mock.calls.length, 0);
  });

  test("should return 400 for invalid verse reference", async () => {
    const response = await request(app)
      .get("/api/v1/bibles/bba9f40183526463-01/verses/verse-reference")
      .query({ verseReference: "FakeBookName 14:6" });

    assert.equal(response.status, 400);
    assert.equal(response.body.error, "Bad Request");
    assert.match(response.body.errorDescription, /Invalid book name/);
    assert.match(response.body.errorDescription, /at verseReference/);
    assert.equal(mockGetVerse.mock.calls.length, 0);
  });

  test("should return 400 for invalid GET parameters", async () => {
    const response = await request(app)
      .get("/api/v1/bibles/bba9f40183526463-01/verses/verse-reference")
      .query({
        verseReference: "John 14:6",
        contentType: "unknownType",
        includeNotes: "invalid data",
        includeTitles: "invalid data",
      });

    assert.equal(response.status, 400);
    assert.equal(response.body.error, "Bad Request");
    assert.match(response.body.errorDescription, /at contentType/);
    assert.match(response.body.errorDescription, /at includeNotes/);
    assert.match(response.body.errorDescription, /at includeTitles/);
    assert.equal(mockGetVerse.mock.calls.length, 0);
  });
});

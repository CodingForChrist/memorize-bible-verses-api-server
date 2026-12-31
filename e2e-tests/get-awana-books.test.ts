import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { apiFetch } from "./helpers.ts";

describe("Get Awana Books Endpoint", () => {
  test("should successfully return all awana books with 30-day cache header", async () => {
    const response = await apiFetch({
      path: "/api/v1/awana-books",
      queryParameters: { includeVerses: false },
    });

    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(
      response.headers.get("cache-control"),
      "private, max-age=2592000",
    );
    assert.equal(typeof body, "object");
    assert.ok(Array.isArray(body));
    assert.ok(body.length >= 3);

    const firstAwanaBook = body[0];
    assert.deepEqual(Object.keys(firstAwanaBook), [
      "id",
      "title",
      "ageGroup",
      "itemNumber",
      "link",
    ]);
  });

  test("should successfully return a single awana book", async () => {
    const bookId = "tt-mission-agents-of-grace-kids-handbook";
    const response = await apiFetch({
      path: `/api/v1/awana-books/${bookId}`,
      queryParameters: { includeVerses: true },
    });

    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(typeof body, "object");

    const { id, verseList } = body;
    assert.equal(id, bookId);
    assert.ok(Array.isArray(verseList));
    assert.ok(verseList.length > 10);
  });

  test("should error for an invalid awana book id", async () => {
    const response = await apiFetch({
      path: "/api/v1/awana-books/invalid-book-id",
    });

    const body = await response.json();

    assert.equal(response.status, 400);
    assert.equal(typeof body, "object");

    const { error, errorDescription } = body;
    assert.equal(error, "Bad Request");
    assert.match(errorDescription, /at awanaBookId/);
  });
});

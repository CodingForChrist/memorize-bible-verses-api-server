import { describe, test } from "node:test";
import assert from "node:assert/strict";

async function fetchAllAwanaBooks(
  queryParameters: Record<string, string | boolean> = {},
) {
  const appUserId = process.env.APPLICATION_USER_ID as string;
  const baseUrl = process.env.BASE_URL as string;
  const url = new URL(`${baseUrl}/api/v1/awana-books`);

  for (const [key, value] of Object.entries(queryParameters)) {
    url.searchParams.set(key, String(value));
  }

  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      "Application-User-Id": appUserId,
    },
  });

  return response;
}

async function fetchAwanaBook(
  bookId: string,
  queryParameters: Record<string, string | boolean> = {},
) {
  const appUserId = process.env.APPLICATION_USER_ID as string;
  const baseUrl = process.env.BASE_URL as string;
  const url = new URL(`${baseUrl}/api/v1/awana-books/${bookId}`);

  for (const [key, value] of Object.entries(queryParameters)) {
    url.searchParams.set(key, String(value));
  }

  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      "Application-User-Id": appUserId,
    },
  });

  return response;
}

describe("Get Awana Books Endpoint", () => {
  test("should successfully return all awana books", async () => {
    const response = await fetchAllAwanaBooks({
      includeVerses: false,
    });

    const body = await response.json();

    assert.equal(response.status, 200);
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
    const response = await fetchAwanaBook(bookId, {
      includeVerses: true,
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
    const response = await fetchAwanaBook("invalid-book-id");

    const body = await response.json();

    assert.equal(response.status, 400);
    assert.equal(typeof body, "object");

    const { error, errorDescription } = body;
    assert.equal(error, "Bad Request");
    assert.match(
      errorDescription,
      /✖ Invalid option: expected one of "sparks-hangglider-handbook"\|"tt-mission-agents-of-grace-kids-handbook"\|"tt-mission-discovery-of-grace-kids-handbook"\n {2}→ at awanaBookId/,
    );
  });
});

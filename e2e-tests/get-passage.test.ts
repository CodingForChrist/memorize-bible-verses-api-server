import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { apiFetch } from "./helpers.ts";

// Berean Standard Bible (BSB)
const passagePath =
  "/api/v1/bibles/bba9f40183526463-01/passages/verse-reference";

describe("Get Passage Endpoint", () => {
  test("should successfully return 2 Corinthians 5:17", async () => {
    const response = await apiFetch({
      path: passagePath,
      queryParameters: {
        verseReference: "2 Corinthians 5:17",
        contentType: "text",
      },
    });

    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(typeof body, "object");
    assert.equal(typeof body.data, "object");

    const { reference, content } = body.data;
    assert.equal(reference, "2 Corinthians 5:17");
    assert.match(
      content,
      /\[17\] Therefore if anyone is in Christ, he is a new creation\. The old has passed away\. Behold, the new has come!/,
    );
  });

  test("should error for an invalid verse range", async () => {
    const response = await apiFetch({
      path: passagePath,
      queryParameters: {
        verseReference: "2 Corinthians 5:17-10",
        contentType: "text",
      },
    });

    const body = await response.json();

    assert.equal(response.status, 400);
    assert.equal(typeof body, "object");

    const { error, errorDescription } = body;
    assert.equal(error, "Bad Request");
    assert.match(errorDescription, /End verse cannot be less than start verse/);
    assert.match(errorDescription, /at verseReference/);
  });

  test("should error for a misspelled book name", async () => {
    const response = await apiFetch({
      path: passagePath,
      queryParameters: {
        verseReference: "2 MisspelledBookName 5:17",
        contentType: "text",
      },
    });

    const body = await response.json();

    assert.equal(response.status, 400);
    assert.equal(typeof body, "object");

    const { error, errorDescription } = body;
    assert.equal(error, "Bad Request");
    assert.match(errorDescription, /Invalid book name/);
    assert.match(errorDescription, /at verseReference/);
  });

  test("should error for a verse not found", async () => {
    const response = await apiFetch({
      path: passagePath,
      queryParameters: {
        // This verse does not exist, so it should return a 404 error
        verseReference: "2 Corinthians 5:99",
        contentType: "text",
      },
    });

    const body = await response.json();

    assert.equal(response.status, 404);
    assert.equal(typeof body, "object");

    const { error, errorDescription } = body;
    assert.equal(error, "Not Found");
    assert.equal(errorDescription, "Could not find that passage");
  });
});

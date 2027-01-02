import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { apiFetch } from "./helpers.ts";

describe("Verse List Endpoint", () => {
  test("should successfully return verses for 2026", async () => {
    const response = await apiFetch({
      path: "/api/v1/verse-of-the-day/verse-list",
      queryParameters: { year: "2026" },
    });

    const body = await response.json();

    assert.equal(response.status, 200);
    assert.ok(Array.isArray(body));
    assert.ok(body.length >= 365);

    assert.deepEqual(Object.keys(body[0]), ["verse", "date", "formattedDate"]);
  });

  test("should successfully return verses for 2027", async () => {
    const response = await apiFetch({
      path: "/api/v1/verse-of-the-day/verse-list",
      queryParameters: { year: "2027" },
    });

    const body = await response.json();

    assert.equal(response.status, 200);
    assert.ok(Array.isArray(body));
    assert.ok(body.length >= 365);

    assert.deepEqual(Object.keys(body[0]), [
      "verse",
      "date",
      "formattedDate",
      "description",
    ]);
  });

  test("should error for an invalid year", async () => {
    const response = await apiFetch({
      path: "/api/v1/verse-of-the-day/verse-list",
      queryParameters: {
        // old unsupported year
        year: "2020",
      },
    });

    const body = await response.json();

    assert.equal(response.status, 400);
    assert.equal(typeof body, "object");

    const { error, errorDescription } = body;
    assert.equal(error, "Bad Request");
    assert.match(errorDescription, /at year/);
  });
});

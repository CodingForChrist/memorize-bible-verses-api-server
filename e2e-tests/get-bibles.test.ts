import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { apiFetch } from "./helpers.ts";

describe("Get Bibles Endpoint", () => {
  test("should successfully return all bibles", async () => {
    const response = await apiFetch({
      path: "/api/v1/bibles",
      queryParameters: {
        language: "eng",
        includeFullDetails: false,
      },
    });

    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(typeof body, "object");
    assert.ok(Array.isArray(body.data));
    assert.ok(body.data.length > 20);

    const firstBible = body.data[0];
    for (const key of [
      "id",
      "abbreviation",
      "abbreviationLocal",
      "name",
      "nameLocal",
      "description",
      "type",
      "updatedAt",
      "language",
    ]) {
      assert.ok(
        Object.hasOwn(firstBible, key),
        `expected bible object to contain "${key}"`,
      );
    }
  });

  test("should successfully return a single bible", async () => {
    const response = await apiFetch({
      path: "/api/v1/bibles",
      queryParameters: {
        ids: ["bba9f40183526463-01"],
      },
    });

    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(typeof body, "object");
    assert.ok(Array.isArray(body.data));
    assert.equal(body.data.length, 1);
  });

  test("should successfully return two bibles", async () => {
    const response = await apiFetch({
      path: "/api/v1/bibles",
      queryParameters: {
        ids: ["bba9f40183526463-01", "32664dc3288a28df-02"],
      },
    });

    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(typeof body, "object");
    assert.ok(Array.isArray(body.data));
    assert.equal(body.data.length, 2);
  });

  test("should error for an invalid language code", async () => {
    const response = await apiFetch({
      path: "/api/v1/bibles",
      queryParameters: {
        // language codes should be 3 characters
        language: "english",
      },
    });

    const body = await response.json();

    assert.equal(response.status, 400);
    assert.equal(typeof body, "object");

    const { error, errorDescription } = body;
    assert.equal(error, "Bad Request");
    assert.match(errorDescription, /at language/);
  });
});

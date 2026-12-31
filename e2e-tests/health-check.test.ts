import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { apiFetch } from "./helpers.ts";

describe("Health Check Endpoints", () => {
  test("GET /live returns UP with Cache-Control: no-store", async () => {
    const response = await apiFetch({ path: "/live", includeAuth: false });
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.deepEqual(body, { status: "UP" });
  });

  test("GET /health status should be UP with Cache-Control: no-store", async () => {
    const response = await apiFetch({ path: "/health", includeAuth: false });
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.equal(typeof body, "object");

    const { status, checks } = body;

    assert.equal(status, "UP");
    assert.equal(checks.apiBible.status, "UP");
  });

  test("protected endpoints reject requests without Application-User-Id", async () => {
    const response = await apiFetch({
      path: "/api/v1/awana-books",
      includeAuth: false,
    });
    assert.equal(response.status, 401);
  });
});

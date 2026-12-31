import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { InvalidInputError } from "@americanbible/api-bible-sdk";
import express from "express";
import request from "supertest";

import errorMiddleware from "./error-middleware.ts";

describe("errorMiddleware", () => {
  test("returns 400 for InvalidInputError", async () => {
    const app = express();
    app.get("/bad", () => {
      throw new InvalidInputError("Invalid book name");
    });
    app.use(errorMiddleware);

    const response = await request(app).get("/bad");
    assert.equal(response.status, 400);
    assert.equal(response.get("Cache-Control"), "no-store");
    assert.deepEqual(response.body, {
      error: "Bad Request",
      errorDescription: "Invalid book name",
    });
  });

  test("returns generic 500 without leaking internal error details", async () => {
    const app = express();
    app.get("/boom", () => {
      throw new Error("secret database connection string");
    });
    app.use(errorMiddleware);

    const response = await request(app).get("/boom");
    assert.equal(response.status, 500);
    assert.equal(response.get("Cache-Control"), "no-store");
    assert.deepEqual(response.body, {
      error: "Internal Server Error",
      errorDescription: "An unexpected error occurred.",
    });
  });
});

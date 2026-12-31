import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { createCacheKey } from "./cache-key.ts";

describe("createCacheKey()", () => {
  test("sorts keys and omits nullish values", () => {
    const key = createCacheKey({
      b: "two",
      a: 1,
      ignoredUndefined: undefined,
      // eslint-disable-next-line unicorn/no-null
      ignoredNull: null,
    });
    assert.equal(key, "{a:1,b:two}");
  });

  test("avoids collisions for array values containing commas", () => {
    const keyOne = createCacheKey({ ids: ["a,b", "c"] });
    const keyTwo = createCacheKey({ ids: ["a", "b,c"] });
    assert.notEqual(keyOne, keyTwo);
  });
});

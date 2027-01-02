import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";

import { VerseReferenceSchema } from "../../../services/verse-reference-schema.ts";

const plansDirectory = import.meta.dirname;
const planFiles = readdirSync(plansDirectory)
  .filter((file) => file.endsWith(".json"))
  .toSorted((a, b) => a.localeCompare(b));

describe("verse-of-the-day plans", () => {
  for (const fileName of planFiles) {
    type PlanEntry = {
      verse: string;
      plan: string;
      description: string;
    };

    const filePath = path.join(plansDirectory, fileName);
    const entries: PlanEntry[] = JSON.parse(readFileSync(filePath, "utf8"));

    describe(fileName, () => {
      for (const { verse } of entries) {
        test(`${verse} should not be longer than 2 verses`, () => {
          const { verseCount } = VerseReferenceSchema.parse(verse);
          assert.ok(
            verseCount <= 2,
            `expected "${verse}" to be 2 verses or fewer, but found ${verseCount}`,
          );
        });
      }
    });
  }
});

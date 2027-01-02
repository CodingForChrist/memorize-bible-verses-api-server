import assert from "node:assert/strict";
import { describe, test } from "node:test";
import dayjs from "dayjs";
import isLeapYear from "dayjs/plugin/isLeapYear.js";
import dayOfYear from "dayjs/plugin/dayOfYear.js";

import { VerseReferenceSchema } from "../../services/verse-reference-schema.ts";

import verseOfTheDayList2027 from "./verse-of-the-day-list-2027.json" with { type: "json" };
import bookList from "../book-list.json" with { type: "json" };

dayjs.extend(isLeapYear);
dayjs.extend(dayOfYear);

function getBibleBookNames() {
  return bookList.data.map(({ name }) => {
    return name === "Psalms" ? "Psalm" : name;
  });
}

const year = "2027";

describe(`verse-of-the-day list for year ${year}`, () => {
  const verses = verseOfTheDayList2027.map(({ verse }) => verse);

  test("should not contain duplicate verses", () => {
    const duplicates = verses.filter((verse, index) => {
      return verses.indexOf(verse) !== index;
    });

    assert.equal(
      duplicates.length,
      0,
      `found duplicates: ${duplicates.toString()}`,
    );
  });

  test("should not contain overlapping verses", () => {
    const parsedVerses = verseOfTheDayList2027.map(({ date, verse }) => ({
      date,
      verse,
      parsed: VerseReferenceSchema.parse(verse),
    }));
    const overlaps: string[] = [];

    for (let index = 0; index < parsedVerses.length; index++) {
      for (
        let otherIndex = index + 1;
        otherIndex < parsedVerses.length;
        otherIndex++
      ) {
        const first = parsedVerses[index];
        const second = parsedVerses[otherIndex];
        if (
          first.parsed.fullBookName !== second.parsed.fullBookName ||
          first.parsed.chapter !== second.parsed.chapter
        ) {
          continue;
        }
        const isOverlapping = !(
          first.parsed.verseNumberEnd < second.parsed.verseNumberStart ||
          first.parsed.verseNumberStart > second.parsed.verseNumberEnd
        );
        if (isOverlapping) {
          overlaps.push(
            `${first.date} (${first.verse}) <-> ${second.date} (${second.verse})`,
          );
        }
      }
    }

    assert.equal(
      overlaps.length,
      0,
      `found overlapping verses: ${overlaps.join(", ")}`,
    );
  });

  test("should have one verse for each day of the year", () => {
    const expectedDaysInYear = dayjs(`${year}-01-01`).isLeapYear() ? 366 : 365;
    assert.equal(verses.length, expectedDaysInYear);
  });

  test("should have at least one verse from each book", () => {
    const missingBooks: string[] = [];
    for (const bookName of getBibleBookNames()) {
      const hasBook = verseOfTheDayList2027.some(({ verse }) => {
        return verse.startsWith(bookName);
      });

      if (!hasBook) {
        missingBooks.push(bookName);
      }
    }

    assert.equal(
      missingBooks.length,
      0,
      `no verses found for the following books: ${missingBooks.toString()}`,
    );
  });

  test("date should match array index for day of year", () => {
    for (const [
      index,
      { date, formattedDate },
    ] of verseOfTheDayList2027.entries()) {
      const dayjsDate = dayjs(date);
      assert.equal(dayjsDate.dayOfYear() - 1, index);
      assert.equal(dayjsDate.format("dddd, MMMM D, YYYY"), formattedDate);
    }
  });

  for (const verse of verses) {
    describe(`validate verse ${verse}`, () => {
      test("should spell bible book name correctly", () => {
        const hasBook = getBibleBookNames().some((name) => {
          return verse.startsWith(name);
        });

        if (!hasBook) {
          throw new Error(`Unknown book name for verse "${verse}"`);
        }
      });

      test("should be in expected verse reference format", () => {
        try {
          VerseReferenceSchema.parse(verse);
        } catch (error) {
          throw new Error(`Invalid verse format for "${verse}"`, {
            cause: error,
          });
        }
      });

      test("should not be longer than 3 verses", () => {
        const { verseCount } = VerseReferenceSchema.parse(verse);
        if (verseCount > 3) {
          throw new Error(
            `verse reference range contains too many verses ${verse}`,
          );
        }
      });
    });
  }
});

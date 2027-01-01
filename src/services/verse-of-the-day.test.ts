import assert from "node:assert/strict";
import { describe, test, mock } from "node:test";

const verseOfTheDayList = [
  {
    verse: "Genesis 1:1",
    date: "2027-01-01",
    formattedDate: "Friday, January 1, 2027",
  },
  {
    verse: "Genesis 1:2",
    date: "2027-01-02",
    formattedDate: "Saturday, January 2, 2027",
  },
  {
    verse: "Genesis 1:3",
    date: "2027-01-03",
    formattedDate: "Sunday, January 3, 2027",
  },
];

mock.module("../data/verse-of-the-day/verse-of-the-day-list-2027.json", {
  exports: {
    default: verseOfTheDayList,
  },
});

const { getVerseList, getVerseReferenceOfTheDay } =
  await import("./verse-of-the-day.ts");

describe("getVerseReferenceOfTheDay()", () => {
  test("should return a verse reference in the collection", () => {
    assert.deepEqual(getVerseReferenceOfTheDay("2027-01-01T00:00:00+05:00"), {
      verseReference: "Genesis 1:1",
      dayOfTheYear: 1,
      formattedDate: "January 1, 2027 12:00 AM",
    });
    assert.deepEqual(getVerseReferenceOfTheDay("2027-01-02T00:00:00+05:00"), {
      verseReference: "Genesis 1:2",
      dayOfTheYear: 2,
      formattedDate: "January 2, 2027 12:00 AM",
    });
    assert.deepEqual(getVerseReferenceOfTheDay("2027-01-03T00:00:00+05:00"), {
      verseReference: "Genesis 1:3",
      dayOfTheYear: 3,
      formattedDate: "January 3, 2027 12:00 AM",
    });
  });

  test("should throw an error for an invalid date", () => {
    assert.throws(
      () => getVerseReferenceOfTheDay("2024-01-01T00:00:00+05:00"),
      {
        message:
          "Invalid year. Supported years are 2025, 2026, 2027. Received: 2024",
      },
    );
    assert.throws(
      () => getVerseReferenceOfTheDay("2028-12-31T00:00:00+05:00"),
      {
        message:
          "Invalid year. Supported years are 2025, 2026, 2027. Received: 2028",
      },
    );
    assert.throws(() => getVerseReferenceOfTheDay("some bad value"), {
      message: "Invalid date. Received: some bad value",
    });
  });
});

describe("getVerseList()", () => {
  test("returns the verse list for a supported year", () => {
    const list = getVerseList(2027);
    assert.deepEqual(list, verseOfTheDayList);
  });

  test("throws for an unsupported year", () => {
    assert.throws(() => getVerseList(2024), {
      message:
        "Invalid year. Supported years are 2025, 2026, 2027. Received: 2024",
    });
  });
});

import dayjs from "dayjs";
import dayOfYear from "dayjs/plugin/dayOfYear.js";
import localizedFormat from "dayjs/plugin/localizedFormat.js";
import utc from "dayjs/plugin/utc.js";

import verseOfTheDayList2025 from "../data/verse-of-the-day/archive/verse-of-the-day-list-2025.json" with { type: "json" };
import verseOfTheDayList2026 from "../data/verse-of-the-day/archive/verse-of-the-day-list-2026.json" with { type: "json" };
import verseOfTheDayList2027 from "../data/verse-of-the-day/verse-of-the-day-list-2027.json" with { type: "json" };

dayjs.extend(dayOfYear);
dayjs.extend(localizedFormat);
dayjs.extend(utc);

const verseOfTheDayListsByYear = new Map([
  [2025, verseOfTheDayList2025],
  [2026, verseOfTheDayList2026],
  [2027, verseOfTheDayList2027],
]);

export const supportedYears = verseOfTheDayListsByYear.keys().toArray();

export function getVerseReferenceOfTheDay(
  dateISOStringWithTimezoneOffset: string,
) {
  const originalTimezone = dateISOStringWithTimezoneOffset.slice(-6);
  const dayjsDate = dayjs(dateISOStringWithTimezoneOffset).utcOffset(
    originalTimezone,
  );

  if (dayjsDate.isValid() === false) {
    throw new Error(
      `Invalid date. Received: ${dateISOStringWithTimezoneOffset}`,
    );
  }

  const year = dayjsDate.year();
  const verseOfTheDayList = verseOfTheDayListsByYear.get(year);

  if (!verseOfTheDayList) {
    throw new Error(
      `Invalid year. Supported years are ${supportedYears.join(", ")}. Received: ${year}`,
    );
  }

  const dayOfTheYear = dayjsDate.dayOfYear();
  const dayOfTheYearIndex = dayOfTheYear - 1;

  const verseReference = verseOfTheDayList[dayOfTheYearIndex].verse;

  return {
    verseReference,
    dayOfTheYear,
    formattedDate: dayjsDate.format("LLL"),
  };
}

export function getVerseList(year: number) {
  const verseOfTheDayList = verseOfTheDayListsByYear.get(year);

  if (!verseOfTheDayList) {
    throw new Error(
      `Invalid year. Supported years are ${supportedYears.join(", ")}. Received: ${year}`,
    );
  }

  return verseOfTheDayList;
}

import { z } from "zod/v4";
import { getPassage } from "../services/api-bible/index.ts";
import { transformVerseReferenceToPassageId } from "../services/api-bible/transform-verse-reference.ts";
import {
  getVerseReferenceOfTheDay,
  supportedYears,
} from "../services/verse-of-the-day.ts";
import type { Request, Response } from "express";

export default async function verseOfTheDayRouteHandler(
  request: Request,
  response: Response,
) {
  const schema = z.object({
    bibleId: z.string().min(4).max(40),
    date: z.iso.datetime({ offset: true }).refine(
      (value) => {
        const year = Number(value.slice(0, 4));
        return supportedYears.includes(year);
      },
      {
        message: `Invalid year. Supported years are ${supportedYears.join(", ")}.`,
      },
    ),
  });

  const { bibleId, date } = schema.parse({
    ...request.params,
    ...request.query,
  });

  const { verseReference, dayOfTheYear, formattedDate } =
    getVerseReferenceOfTheDay(date);
  const passageId = transformVerseReferenceToPassageId(verseReference);

  const results = await getPassage(bibleId, passageId, {
    includeTitles: false,
  });
  response.status(200).json({
    ...results,
    formattedDate,
    dayOfTheYear,
    verseReference,
  });
}

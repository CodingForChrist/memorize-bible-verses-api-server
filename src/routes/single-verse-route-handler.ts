import { z } from "zod/v4";
import { getVerse } from "../services/api-bible/index.ts";
import { transformVerseReferenceToVerseId } from "../services/api-bible/transform-verse-reference.ts";
import type { Request, Response } from "express";

export default async function singleVerseRouteHandler(
  request: Request,
  response: Response,
) {
  const schema = z
    .object({
      bibleId: z.string().min(4).max(40),
      verseReference: z
        .string()
        .min(6)
        .max(40)
        .superRefine((value, context) => {
          try {
            transformVerseReferenceToVerseId(value);
          } catch (error) {
            context.addIssue(String(error as Error));
          }
        }),
      contentType: z.enum(["html", "json", "text"]).optional(),
      includeNotes: z.stringbool().optional(),
      includeTitles: z.stringbool().optional(),
      includeChapterNumbers: z.stringbool().optional(),
      includeVerseNumbers: z.stringbool().optional(),
      includeVerseSpans: z.stringbool().optional(),
    })
    .transform(({ verseReference, ...rest }) => {
      const verseId = transformVerseReferenceToVerseId(verseReference);
      return {
        ...rest,
        verseId,
      };
    });

  const {
    bibleId: trustedBibleId,
    verseId: trustedVerseId,
    ...trustedParameters
  } = schema.parse({
    ...request.params,
    ...request.query,
  });

  const results = await getVerse(
    trustedBibleId,
    trustedVerseId,
    trustedParameters,
  );
  response.status(200).json(results);
}

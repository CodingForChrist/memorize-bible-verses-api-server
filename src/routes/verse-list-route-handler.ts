import { z } from "zod/v4";
import { listVerses } from "../services/api-bible/index.ts";
import type { Request, Response } from "express";

export default async function verseListRouteHandler(
  request: Request,
  response: Response,
) {
  const schema = z.object({
    bibleId: z.string().min(4).max(40),
    chapterId: z.string().min(5).max(8),
  });

  const { bibleId: trustedBibleId, chapterId: trustedChapterId } = schema.parse(
    {
      ...request.params,
      ...request.query,
    },
  );

  const results = await listVerses(trustedBibleId, trustedChapterId);
  response.status(200).json(results);
}

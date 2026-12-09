import { z } from "zod/v4";
import { listChapters } from "../services/api-bible/index.ts";
import type { Request, Response } from "express";

export default async function chapterListRouteHandler(
  request: Request,
  response: Response,
) {
  const schema = z.object({
    bibleId: z.string().min(4).max(40),
    bookId: z.string().length(3),
  });

  const { bibleId: trustedBibleId, bookId: trustedBookId } = schema.parse({
    ...request.params,
    ...request.query,
  });

  const results = await listChapters(trustedBibleId, trustedBookId);
  response.status(200).json(results);
}

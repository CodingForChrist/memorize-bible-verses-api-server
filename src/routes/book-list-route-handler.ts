import { z } from "zod/v4";
import { listBooks } from "../services/api-bible/index.ts";
import type { Request, Response } from "express";

export default async function bookListRouteHandler(
  request: Request,
  response: Response,
) {
  const schema = z.object({
    bibleId: z.string().min(4).max(40),
    includeChapters: z.stringbool().optional(),
    includeChaptersAndSections: z.stringbool().optional(),
  });

  const { bibleId: trustedBibleId, ...trustedParameters } = schema.parse({
    ...request.params,
    ...request.query,
  });

  const results = await listBooks(trustedBibleId, trustedParameters);
  response.status(200).json(results);
}

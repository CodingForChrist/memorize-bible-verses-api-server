import { z } from "zod/v4";
import { searchForVerses } from "../services/api-bible/index.ts";
import type { Request, Response } from "express";

export default async function searchRouteHandler(
  request: Request,
  response: Response,
) {
  const schema = z.object({
    bibleId: z.string().min(4).max(40),
    query: z.string().min(4).max(40),
    limit: z.coerce.number().int().min(1).optional(),
    offset: z.coerce.number().int().min(0).optional(),
    sort: z.enum(["relevance", "canonical", "reverse-canonical"]).optional(),
    range: z.string().optional(),
    fuzziness: z.enum(["AUTO", "0", "1", "2"]).optional(),
  });

  const { bibleId: trustedBibleId, ...trustedParameters } = schema.parse({
    ...request.params,
    ...request.query,
  });

  const results = await searchForVerses(trustedBibleId, trustedParameters);
  response.status(200).json(results);
}

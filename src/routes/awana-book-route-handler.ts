import { z } from "zod/v4";
import { getAllBooks, getBookById } from "../services/awana-books.ts";
import type { Request, Response } from "express";

export default async function awanaBookRouteHandler(
  request: Request,
  response: Response,
) {
  const schema = z.object({
    awanaBookId: z
      .enum([
        "sparks-hangglider-handbook",
        "tt-mission-agents-of-grace-kids-handbook",
        "tt-mission-discovery-of-grace-kids-handbook",
      ])
      .optional(),
    includeVerses: z.stringbool().default(false),
  });

  const { awanaBookId, includeVerses } = schema.parse({
    ...request.params,
    ...request.query,
  });

  const data = awanaBookId
    ? getBookById(awanaBookId, { includeVerses })
    : getAllBooks({ includeVerses });

  response.status(200).json(data);
}

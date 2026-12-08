import { z } from "zod/v4";
import { listBibles } from "../services/api-bible/index.ts";
import type { Request, Response } from "express";

export default async function bibleListRouteHandler(
  request: Request,
  response: Response,
) {
  const schema = z.object({
    language: z.string().length(3).optional(),
    abbreviation: z.string().optional(),
    name: z.string().optional(),
    ids: z.string().array().optional(),
    includeFullDetails: z.union([z.boolean(), z.stringbool()]).optional(),
  });

  const trustedParameters = schema.parse(request.query);
  const results = await listBibles(trustedParameters);
  response.status(200).json(results);
}

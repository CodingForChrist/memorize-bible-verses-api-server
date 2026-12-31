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
    includeFullDetails: z.stringbool().optional(),
    ids: z
      .union([z.string(), z.string().array()])
      .optional()
      .transform((value) => {
        if (value === undefined) {
          return;
        }
        return Array.isArray(value) ? value : [value];
      }),
  });

  const trustedParameters = schema.parse(request.query);
  const results = await listBibles(trustedParameters);
  response.status(200).json(results);
}

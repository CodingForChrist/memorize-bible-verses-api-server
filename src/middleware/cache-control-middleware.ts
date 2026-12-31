import type { Request, Response, NextFunction } from "express";

const thirtyDaysInSeconds = 30 * 24 * 60 * 60;

export default function cacheControlMiddleware(
  _request: Request,
  response: Response,
  next: NextFunction,
) {
  response.set("Cache-Control", `private, max-age=${thirtyDaysInSeconds}`);
  next();
}

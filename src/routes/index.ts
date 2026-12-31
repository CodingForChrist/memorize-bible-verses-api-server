import { Router } from "express";

import bibleListRouteHandler from "./bible-list-route-handler.ts";
import bookListRouteHandler from "./book-list-route-handler.ts";
import chapterListRouteHandler from "./chapter-list-route-handler.ts";
import verseListRouteHandler from "./verse-list-route-handler.ts";
import healthCheckRouteHandler from "./health-check-route-handler.ts";
import singleVerseRouteHandler from "./single-verse-route-handler.ts";
import passageRouteHandler from "./passage-route-handler.ts";
import searchRouteHandler from "./search-route-handler.ts";
import verseOfTheDayRouteHandler from "./verse-of-the-day-route-handler.ts";
import verseOfTheDayVerseListRouteHandler from "./verse-of-the-day-verse-list-route-handler.ts";
import awanaBookRouteHandler from "./awana-book-route-handler.ts";

import authorizationMiddleware from "../middleware/authorization-middleware.ts";

const router = Router();

// skip authorization middleware for health checks
router.get("/live", (_request, response) => {
  response.set("Cache-Control", "no-store");
  response.status(200).json({ status: "UP" });
});
router.get("/health", healthCheckRouteHandler);

router.use(authorizationMiddleware);

const thirtyDaysInSeconds = 30 * 24 * 60 * 60;
router.use((_request, response, next) => {
  response.set("Cache-Control", `private, max-age=${thirtyDaysInSeconds}`);
  next();
});

const apiBasePath = "/api/v1";

// endpoints that return lists of resources
router.get(`${apiBasePath}/bibles`, bibleListRouteHandler);
router.get(`${apiBasePath}/bibles/:bibleId/books`, bookListRouteHandler);
router.get(
  `${apiBasePath}/bibles/:bibleId/books/:bookId/chapters`,
  chapterListRouteHandler,
);
router.get(
  `${apiBasePath}/bibles/:bibleId/chapters/:chapterId/verses`,
  verseListRouteHandler,
);

// endpoints that return verses
router.get(
  `${apiBasePath}/bibles/:bibleId/verses/verse-reference`,
  singleVerseRouteHandler,
);
router.get(
  `${apiBasePath}/bibles/:bibleId/passages/verse-reference`,
  passageRouteHandler,
);
router.get(`${apiBasePath}/bibles/:bibleId/search`, searchRouteHandler);

// Custom endpoints
router.get(
  `${apiBasePath}/bibles/:bibleId/verse-of-the-day`,
  verseOfTheDayRouteHandler,
);
router.get(
  `${apiBasePath}/verse-of-the-day/verse-list`,
  verseOfTheDayVerseListRouteHandler,
);
router.get(`${apiBasePath}/awana-books{/:awanaBookId}`, awanaBookRouteHandler);

export default router;

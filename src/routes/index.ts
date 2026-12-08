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

// skip authorization middleware for health check
router.get("/health", healthCheckRouteHandler);

router.use(authorizationMiddleware);

router.post("/api/v1/bibles", bibleListRouteHandler);
router.post("/api/v1/bibles/:bibleId/books", bookListRouteHandler);
router.post(
  "/api/v1/bibles/:bibleId/books/:bookId/chapters",
  chapterListRouteHandler,
);
router.post(
  "/api/v1/bibles/:bibleId/chapters/:chapterId/verses",
  verseListRouteHandler,
);
router.post("/api/v1/bibles/:bibleId/search", searchRouteHandler);
router.post(
  "/api/v1/bibles/:bibleId/verses/verse-reference",
  singleVerseRouteHandler,
);
router.post(
  "/api/v1/bibles/:bibleId/passages/verse-reference",
  passageRouteHandler,
);
router.post(
  "/api/v1/bibles/:bibleId/verse-of-the-day",
  verseOfTheDayRouteHandler,
);
router.post(
  "/api/v1/verse-of-the-day/verse-list",
  verseOfTheDayVerseListRouteHandler,
);
router.post("/api/v1/awana-books{/:awanaBookId}", awanaBookRouteHandler);

export default router;

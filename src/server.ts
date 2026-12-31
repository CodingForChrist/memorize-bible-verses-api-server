import express from "express";

import corsMiddleware from "./middleware/cors-middleware.ts";
import cacheControlMiddleware from "./middleware/cache-control-middleware.ts";
import errorMiddleware from "./middleware/error-middleware.ts";
import logger from "./services/logger.ts";
import routes from "./routes/index.ts";

import type { Request, Response, NextFunction } from "express";

const app = express();

app.disable("x-powered-by");

app.use(corsMiddleware);
app.use(cacheControlMiddleware);
app.use(routes);

app.use(errorMiddleware);

app.use((_request: Request, response: Response, _next: NextFunction) => {
  response.set("Cache-Control", "no-store");
  response.status(404).json({
    error: "404 Not Found",
  });
});

const hostname = process.env.HOSTNAME ?? "localhost";
const port = Number(process.env.PORT ?? 4000);

const server = app.listen(port, hostname, (error) => {
  if (error) {
    logger.error(error, "API server failed to start");
    process.exitCode = 1;
    return;
  }

  logger.info(`API server listening at http://${hostname}:${port}`);
});

function shutdown(signal: NodeJS.Signals) {
  logger.info({ signal }, "Shutting down API server");
  server.close((error) => {
    if (!error) {
      return;
    }
    logger.error(error, "Error while shutting down API server");
    process.exitCode = 1;
  });
}

process.once("SIGTERM", shutdown);
process.once("SIGINT", shutdown);

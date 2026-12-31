import cors from "cors";

function getAllowedOrigins() {
  const allowedOriginsString = process.env.ALLOWED_ORIGINS ?? "";
  return allowedOriginsString
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

const corsMiddleware = cors({
  origin(origin, callback) {
    const allowedOrigins = getAllowedOrigins();
    const isAllowed =
      !origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin);

    // @types/cors callback expects Error | null (not undefined)
    // eslint-disable-next-line unicorn/no-null
    return callback(null, isAllowed);
  },
});

export default corsMiddleware;

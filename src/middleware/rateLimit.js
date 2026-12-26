import { rateLimit } from "express-rate-limit";

const RATE_LIMIT_MESSAGE = "Too many requests. Please try again later.";

function readPositiveInt(value, fallback) {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

const windowMs = readPositiveInt(process.env.RATE_LIMIT_WINDOW_MS, 15 * 60 * 1000);

function createLimiter({ name, limit, skip, requestPropertyName } = {}) {
  return rateLimit({
    windowMs,
    limit,
    identifier: name,
    requestPropertyName,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    skip,
    message: {
      success: false,
      message: RATE_LIMIT_MESSAGE,
      error: RATE_LIMIT_MESSAGE,
    },
  });
}

function isHealthCheck(req) {
  return req.originalUrl.split("?")[0] === "/api/health";
}

export const apiRateLimiter = createLimiter({
  name: "api",
  requestPropertyName: "apiRateLimit",
  limit: readPositiveInt(process.env.RATE_LIMIT_MAX, 300),
  skip: isHealthCheck,
});

export const authRateLimiter = createLimiter({
  name: "auth",
  requestPropertyName: "authRateLimit",
  limit: readPositiveInt(process.env.AUTH_RATE_LIMIT_MAX, 20),
});

export const contactRateLimiter = createLimiter({
  name: "contact",
  requestPropertyName: "contactRateLimit",
  limit: readPositiveInt(process.env.CONTACT_RATE_LIMIT_MAX, 8),
});

export const proxyRateLimiter = createLimiter({
  name: "proxy",
  requestPropertyName: "proxyRateLimit",
  limit: readPositiveInt(process.env.PROXY_RATE_LIMIT_MAX, 120),
});

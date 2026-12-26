import dotenv from "dotenv";
dotenv.config();

import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import helmet from "helmet";
import cors from "cors";
import mongoose from "mongoose";

import messageRoutes from "./src/routes/messageRoutes.js";
import globalGivingRoutes from "./src/routes/api/globalgiving.js";
import atlasRoutes from "./src/routes/api/atlas.js";
import mexicanNGOsRoutes from "./src/routes/api/mexican-ngos.js";
import authRoutes from "./routes/authRoutes.js";
import activityRoutes from "./src/routes/activityRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import dashboardRoutes from "./src/routes/dashboardRoutes.js";
import {
  apiRateLimiter,
  authRateLimiter,
  contactRateLimiter,
  proxyRateLimiter,
} from "./src/middleware/rateLimit.js";

const isProduction = process.env.NODE_ENV === "production";
const app = express();

if (isProduction) {
  app.set("trust proxy", 1);
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET === "default_secret_key") {
    console.error("JWT_SECRET must be set to a strong value in production.");
    process.exit(1);
  }
  if (!process.env.MONGODB_URI) {
    console.error("MONGODB_URI must be set in production.");
    process.exit(1);
  }
}

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/causeconnect";
mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err.message));

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "public", "dist");
const indexHtml = path.join(publicDir, "index.html");

app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        "default-src": ["'self'"],
        "script-src": ["'self'", "https://cdn.jsdelivr.net"],
        "style-src": ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net", "https://fonts.googleapis.com"],
        "font-src": ["'self'", "https://fonts.gstatic.com", "data:"],
        "img-src": ["'self'", "data:", "https:"],
        "connect-src": ["'self'"],
        "frame-src": ["'self'", "https://www.youtube-nocookie.com", "https://www.youtube.com"],
        "object-src": ["'none'"],
        "base-uri": ["'none'"],
        "frame-ancestors": ["'none'"],
        "form-action": ["'self'"],
      },
    },
    crossOriginEmbedderPolicy: false,
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
  })
);

app.use(
  cors({
    origin: isProduction ? false : true,
  })
);

app.use((req, res, next) => {
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  next();
});

app.use(express.static(publicDir, { index: false, maxAge: isProduction ? "1h" : 0 }));
app.use(
  "/vendor/gsap",
  express.static(path.join(__dirname, "node_modules", "gsap"))
);
app.use(express.urlencoded({ extended: true }));
app.use(express.json({ limit: "100kb" }));

app.use("/api", apiRateLimiter);
app.use("/api/auth/login", authRateLimiter);
app.use("/api/auth/signup", authRateLimiter);
app.use("/api/contact", contactRateLimiter);
app.use("/api/gg", proxyRateLimiter);
app.use("/api/atlas", proxyRateLimiter);

app.get("/api/health", (_req, res) => {
  const mongoReady = mongoose.connection.readyState === 1;
  res.status(mongoReady ? 200 : 503).json({
    ok: mongoReady,
    mongo: mongoReady ? "connected" : "unavailable",
  });
});

app.use("/api/contact", messageRoutes);
app.use("/api/gg", globalGivingRoutes);
app.use("/api/atlas", atlasRoutes);
app.use("/api/mexican-ngos", mexicanNGOsRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/activities", activityRoutes);
app.use("/api/user", userRoutes);
app.use("/api/dashboard", dashboardRoutes);

const spaRoutes = new Set([
  "/",
  "/directory",
  "/sdgs",
  "/contact",
  "/dashboard",
  "/welcome",
  "/login",
  "/signup",
  "/profile",
]);

app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api") || req.path.startsWith("/vendor")) {
    return next();
  }
  res.status(spaRoutes.has(req.path) ? 200 : 404).sendFile(indexHtml);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`CauseConnect running on http://localhost:${PORT}`);
});

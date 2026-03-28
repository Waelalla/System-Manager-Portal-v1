import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import path from "path";
import router from "./routes";
import publicRouter from "./routes/public.js";
import { logger } from "./lib/logger";

const app: Express = express();

const isDev = process.env.NODE_ENV !== "production";
const corsOrigin = process.env.CORS_ORIGIN;

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);

app.use(
  cors(
    isDev
      ? {}
      : {
          origin: corsOrigin ?? false,
          credentials: true,
        },
  ),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const uploadsDir = path.resolve(process.cwd(), "uploads");
app.use("/api/uploads", express.static(uploadsDir));

// Serve static frontend files
const publicDir = path.resolve(process.cwd(), "public");
app.use(express.static(publicDir));

app.use("/api/public", publicRouter);
app.use("/api", router);

// SPA fallback - serve index.html for all non-API routes
app.use((req, res, next) => {
  if (!req.path.startsWith("/api")) {
    res.sendFile(path.join(publicDir, "index.html"));
  } else {
    next();
  }
});

export default app;

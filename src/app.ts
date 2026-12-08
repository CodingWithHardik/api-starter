import Elysia from "elysia";
import { helmet } from "elysia-helmet";
import { env } from "@/config/env.config";
import { cors } from "@elysia/cors";

export const app = new Elysia();

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      scriptSrc: ["'self'", "https://cdn.jsdelivr.net", "'unsafe-inline'"],
      styleSrc: ["'self'", "https://cdn.jsdelivr.net", "'unsafe-inline'"],
      connectSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
      workerSrc: ["'self'", "blob:"],
      upgradeInsecureRequests: env.NODE_ENV === "production" ? [] : null,
    }
  },
  hsts: env.NODE_ENV === "production", 
}));
app.use(backendInstance);
app.use(requestLogger);
app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true,
  }),
);
app.use(globalErrorHandler);

const healthController = new HealthController();

app.get("/live", healthController.live);
app.get("/ready", healthController.ready);
app.get("/health", healthController.health);

app.use(globalRateLimiter);

import { backendInstance } from "@/middleware/backend-instance.middleware";
import { requestLogger } from "@/middleware/request-logger.middleware";
import { globalErrorHandler } from "@/middleware/error.middleware";
import { HealthController } from "@/module/health-check/health.controller";
import { globalRateLimiter } from "@/middleware/rate-limit/global-rate-limit.middleware";
import { versionManager } from "./plugins/version.manager";

app.use(versionManager);
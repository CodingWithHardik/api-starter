import Elysia from "elysia";

export const app = new Elysia();

app.use(backendInstance);
app.use(requestLogger);

import { backendInstance } from "./middleware/backend-instance.middleware";
import { requestLogger } from "./middleware/request-logger.middleware";
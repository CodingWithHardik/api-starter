import Elysia from "elysia";

export const app = new Elysia();

app.use(backendInstance)

import { backendInstance } from "./middleware/backend-instance.middleware";
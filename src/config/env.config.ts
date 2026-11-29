import dotenv from "dotenv";
import fs from "fs"

const envFiles: Record<string, string[]> = {
    production: [".env.production", ".env.prod"],
    testing: [".env.testing", ".env.test"],
    development: [".env.development", ".env.dev", ".env.local",]
};

const files = envFiles[process.env.NODE_ENV ?? ""] ?? [];

const envFile = files.find(fs.existsSync) ?? ".env";

dotenv.config({ path: envFile });

import { z } from "zod";
import { envSchema } from "./env.schema";

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
    console.error(
        "Invalid environment variables: ",
        z.treeifyError(parsedEnv.error)
    )
    process.exit(1);
}

export const env = parsedEnv.data;
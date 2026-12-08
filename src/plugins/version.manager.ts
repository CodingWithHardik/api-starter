import { Elysia } from "elysia";
import { env } from "@/config/env.config";
import { versionRouteController } from "./version.controller";
import { versionGate } from "./version.gate";

const common = {
    plugin: versionRouteController,
    docsUrl: env.DOCS_URL,
};

const isEnv = (e: "production" | "testing" | "development") => env.NODE_ENV === e;

const enabledPrefixes = (
    [
        ["/v0", "production"],
        ["/v1", "testing"],
        ["/v2", "development"],
    ] as const
)
    .filter(([, e]) => isEnv(e))
    .map(([prefix]) => prefix);

console.log(`[versions] NODE_ENV=${env.NODE_ENV} serving: ${enabledPrefixes.join(", ") || "none"}`);

export const versionManager = new Elysia({ name: "version-manager" })
    .use(versionGate({ ...common, prefix: "/v0", type: "PRODUCTION",  enabled: isEnv("production") }))
    .use(versionGate({ ...common, prefix: "/v1", type: "TESTING",     enabled: isEnv("testing") }))
    .use(versionGate({ ...common, prefix: "/v2", type: "DEVELOPMENT", enabled: isEnv("development") }));
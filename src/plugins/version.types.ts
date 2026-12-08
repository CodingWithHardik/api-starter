import type { AnyElysia } from "elysia";

export type VersionType = "PRODUCTION" | "TESTING" | "DEVELOPMENT";

export interface VersionGateOptions<P extends AnyElysia = AnyElysia> {
    prefix: `/${string}`;
    plugin: P;
    enabled: boolean;
    type: VersionType;
    docsUrl?: string;
}
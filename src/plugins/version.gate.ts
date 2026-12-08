import { Elysia, type AnyElysia } from "elysia";
import type { VersionGateOptions } from "./version.types";
import { AppError } from "@/middleware/error.middleware";

export function versionGate<P extends AnyElysia>({
    prefix,
    plugin,
    enabled,
    type,
    docsUrl,
}: VersionGateOptions<P>) {
    const name = `version-gate:${prefix}`;

    const live = () =>
        new Elysia({ name, prefix })
            .decorate("versionType", { type })
            .use(plugin);

    if (enabled) return live();

    const disabled = ({ set }: { set: { headers: Record<string, any> } }) => {
        if (docsUrl) set.headers["link"] = `<${docsUrl}>; rel="documentation"`;
        throw new AppError("This version is currently disabled", 503);
    };

    return new Elysia({ name, prefix })
        .all("/", disabled)
        .all("/*", disabled) as unknown as ReturnType<typeof live>;
}
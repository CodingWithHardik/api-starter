import { CacheAsync } from "../../utils/common/helpers/CacheAsync";
import type { Context } from "elysia";
import { prisma } from "../../lib/prisma";
import { redis } from "../../lib/redis";

export class HealthController {
    live = CacheAsync(async ({ set }: Context) => {
        set.status = 200;
        return {
            success: true,
            status: "ALIVE",
            timestamp: new Date().toISOString()
        };
    });

    ready = CacheAsync(async ({ set }: Context) => {
        try {
            await prisma.execute(prisma.raw.sql`SELECT 1`.affectedCount().build());
            await redis.ping();
            set.status = 200;
            return {
                success: true,
                status: "READY",
                timestamp: new Date().toISOString()
            };
        } catch (error) {
            set.status = 504;
            return {
                success: false,
                status: "NOT_READY",
                timestamp: new Date().toISOString()
            }
        }
    })

    private async checkDatabaseConnection(): Promise<boolean> {
        try {
            await prisma.execute(prisma.raw.sql`SELECT 1`.affectedCount().build());
            return true;
        } catch (error) {
            return false;
        }
    }

    private async checkRedisConnection(): Promise<boolean> {
        try {
            await redis.ping();
            return true;
        } catch (error) {
            return false;
        }
    }

    health = CacheAsync(async ({ set }: Context) => {
        const isDatabaseConnected = await this.checkDatabaseConnection();
        const isRedisConnected = await this.checkRedisConnection();

        set.status = isDatabaseConnected && isRedisConnected ? 200 : 503;
        return {
            success: isDatabaseConnected && isRedisConnected,
            status: isDatabaseConnected && isRedisConnected ? "READY" : "NOT_READY",
            database: isDatabaseConnected ? "UP" : "DOWN",
            redis: isRedisConnected ? "UP" : "DOWN",
            timestamp: new Date().toISOString()
        };
    })
}
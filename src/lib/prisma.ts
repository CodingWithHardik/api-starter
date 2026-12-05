import "dotenv";
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from "../../.prisma/contract";
import contractJson from '../../.prisma/contract.json' with { type: 'json' };
import { Pool } from "pg";
import { logger } from "@/config/logger";

export const contract = contractFromJson<Contract>(contractJson);

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 10_000,
});

pool.on("connect", () => {
  logger.info("Postgres client connected");
});

pool.on("error", (error) => {
  logger.error({
    status: false,
    message: "Postgres pool error",
    error,
  });
});

export const prisma = postgres({
  contract,
  pg: pool,
});

try {
  const client = await pool.connect();
  await client.query("SELECT 1");
  client.release();
  logger.info("Postgres connected successfully");
} catch (error) {
  logger.error({
    status: false,
    message: "Postgres failed to connect",
    error,
  });
}

export default prisma;
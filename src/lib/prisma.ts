import "dotenv";
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from "../../.prisma/contract";
import contractJson from '../../.prisma/contract.json' with { type: 'json' };
import { Pool } from "pg";

export const contract = contractFromJson<Contract>(contractJson);

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 10_000,
});

export const prisma = postgres({
  contract,
  pg: pool,
});

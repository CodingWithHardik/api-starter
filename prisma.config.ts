import "dotenv";
import { defineConfig as ormConfig, postgres18, postgresDriver } from '@prisma/orm-postgres/config';
import { definePrismaConfig } from 'prisma/config';

export default definePrismaConfig({
  orm: ormConfig({
    contract: {
      path: "./src/schema/**/*.prisma",
      requiredCapabilities: [...postgres18, ...postgresDriver],
    },
    output: "./.prisma",
    migrations: {
      dir: "./migrations"
    },
    db: {
      connection: process.env.DATABASE_URL,
    },
  }),
});

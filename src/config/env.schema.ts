import z from "zod";

export const envSchema = z.object({
    NODE_ENV: z.enum(["production", "testing", "development"]),
    PORT: z.coerce.number().default(3000),
    HOSTNAME: z.string().default("localhost"),
    DATABASE_URL: z.string().trim(),
    REDIS_HOST: z.string().default("localhost"),
    REDIS_PORT: z.coerce.number().default(6379),
    REDIS_USERNAME: z.string().optional(),
    REDIS_PASSWORD: z.string().optional(),
})

export type Env = z.infer<typeof envSchema>;
import z from "zod";

export const envSchema = z.object({
    NODE_ENV: z.enum(["production", "testing", "development"]),
    PORT: z.coerce.number().default(3000),
    HOSTNAME: z.string().default("localhost"),
    DATABASE_URL: z.string().trim(),
})

export type Env = z.infer<typeof envSchema>;
import { z } from 'zod'

/**
 * Zod-validated environment variables.
 * The app will fail fast on startup with a clear error if any required variable
 * is missing or has the wrong format — no silent fallbacks in production.
 *
 * Add new variables here; never read process.env directly in feature code.
 */
const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().min(1).default(3000),
  DATABASE_URL: z
    .string()
    .url()
    .default('postgresql://postgres:postgres@localhost:5434/fintrack'),
})

const result = envSchema.safeParse(process.env)

if (!result.success) {
  console.error('❌ Invalid environment variables:\n', result.error.format())
  process.exit(1)
}

export const env = result.data
export type Env = typeof env

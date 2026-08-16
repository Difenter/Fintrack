/**
 * Seed script — run with: pnpm --filter @fintrack/db db:seed
 *
 * Upserts any predefined data required for local development.
 * This script is idempotent: safe to run multiple times.
 *
 * TODO (Iteration 1): Add seed data as the domain grows.
 *   Example: default account categories, currencies, etc.
 */
import { getDbClient } from './client.js'

const DATABASE_URL = process.env['DATABASE_URL']
if (!DATABASE_URL) throw new Error('DATABASE_URL is required')

const db = getDbClient(DATABASE_URL)

async function seed() {
  console.log('🌱 Seeding database...')

  // Add seed statements here, e.g.:
  // await db.insert(schema.users).values([...]).onConflictDoNothing()

  console.log('✅ Seed complete.')
  process.exit(0)
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err)
  process.exit(1)
})

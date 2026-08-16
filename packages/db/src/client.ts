import { drizzle } from 'drizzle-orm/postgres-js'
import type { PostgresJsDatabase } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'

import * as schema from './schema/index.js'

type Schema = typeof schema

let _client: PostgresJsDatabase<Schema> | null = null
let _sql: ReturnType<typeof postgres> | null = null

/**
 * Returns a singleton Drizzle client.
 * Called once at app startup (or lazily on first use).
 */
export function getDbClient(url: string): PostgresJsDatabase<Schema> {
  if (!_client) {
    _sql = postgres(url, { max: 10 })
    _client = drizzle(_sql, { schema })
  }
  return _client
}

export async function closeDbClient(): Promise<void> {
  if (_sql) {
    await _sql.end()
    _sql = null
    _client = null
  }
}

export type DbClient = ReturnType<typeof getDbClient>
export type DbTransaction = Parameters<Parameters<DbClient['transaction']>[0]>[0]
export type DbSession = DbClient | DbTransaction

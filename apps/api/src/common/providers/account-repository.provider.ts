import { AccountRepositoryImpl, getDbClient } from '@fintrack/db'
import type { AccountRepository } from '@fintrack/domain'

import { env } from '../../env.js'

export const ACCOUNT_REPOSITORY = Symbol('ACCOUNT_REPOSITORY')

/**
 * NestJS provider that binds AccountRepository to its Drizzle implementation.
 * The DB client is a singleton — multiple providers sharing it create no extra connections.
 */
export const AccountRepositoryProvider = {
  provide: ACCOUNT_REPOSITORY,
  useValue: new AccountRepositoryImpl(getDbClient(env.DATABASE_URL)) satisfies AccountRepository,
}

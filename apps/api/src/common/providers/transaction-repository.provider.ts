import { TransactionRepositoryImpl, getDbClient } from '@fintrack/db'
import type { TransactionRepository } from '@fintrack/domain'

import { env } from '../../env.js'

export const TRANSACTION_REPOSITORY = Symbol('TRANSACTION_REPOSITORY')

/**
 * NestJS provider that binds TransactionRepository to its Drizzle implementation.
 */
export const TransactionRepositoryProvider = {
  provide: TRANSACTION_REPOSITORY,
  useValue: new TransactionRepositoryImpl(
    getDbClient(env.DATABASE_URL),
  ) satisfies TransactionRepository,
}

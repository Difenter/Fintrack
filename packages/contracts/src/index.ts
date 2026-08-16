import { populateContractRouterPaths } from '@orpc/contract'

import { accountsContract } from './accounts/accounts.contract.js'
import { transactionsContract } from './transactions/transactions.contract.js'

/**
 * Root oRPC contract — the single source of truth for all API procedures.
 * The frontend (web / mobile) imports this to get full type safety for free.
 */
export const appContract = populateContractRouterPaths({
  accounts: accountsContract,
  transactions: transactionsContract,
})

export type AppContract = typeof appContract

export * from './accounts/accounts.contract.js'
export * from './transactions/transactions.contract.js'

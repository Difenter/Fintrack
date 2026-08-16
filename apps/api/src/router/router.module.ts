import { Module } from '@nestjs/common'

import { AccountsRouterModule } from './accounts/accounts.module.js'
import { TransactionsRouterModule } from './transactions/transactions.module.js'

/**
 * Root router — import every feature RouterModule here.
 * Adding a new domain = add one line.
 */
@Module({
  imports: [
    AccountsRouterModule,
    TransactionsRouterModule,
  ],
})
export class RouterModule {}

import { Module } from '@nestjs/common'
import { CqrsModule } from '@nestjs/cqrs'

import { AccountsApplicationModule } from './application/accounts/accounts.module.js'
import { TransactionsApplicationModule } from './application/transactions/transactions.module.js'
import { OrpcConfigModule } from './common/orpc/orpc.config.js'
import { RouterModule } from './router/router.module.js'

@Module({
  imports: [
    CqrsModule.forRoot(),
    OrpcConfigModule,
    AccountsApplicationModule,
    TransactionsApplicationModule,
    RouterModule,
  ],
})
export class AppModule {}

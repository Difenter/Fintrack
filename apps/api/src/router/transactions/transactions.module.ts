import { Module } from '@nestjs/common'

import { TransactionsApplicationModule } from '../../application/transactions/transactions.module.js'
import { TransactionsController } from './transactions.controller.js'

@Module({
  imports: [TransactionsApplicationModule],
  controllers: [TransactionsController],
})
export class TransactionsRouterModule {}

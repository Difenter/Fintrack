import { Module } from '@nestjs/common'
import { CqrsModule } from '@nestjs/cqrs'

import {
  TransactionRepositoryProvider,
} from '../../common/providers/transaction-repository.provider.js'
import { CreateTransactionHandler } from './commands/handlers/create-transaction.handler.js'
import { DeleteTransactionHandler } from './commands/handlers/delete-transaction.handler.js'
import { GetTransactionByIdHandler } from './queries/handlers/get-transaction-by-id.handler.js'
import { ListTransactionsHandler } from './queries/handlers/list-transactions.handler.js'

const CommandHandlers = [CreateTransactionHandler, DeleteTransactionHandler]
const QueryHandlers = [ListTransactionsHandler, GetTransactionByIdHandler]

@Module({
  imports: [CqrsModule],
  providers: [...CommandHandlers, ...QueryHandlers, TransactionRepositoryProvider],
  exports: [TransactionRepositoryProvider],
})
export class TransactionsApplicationModule {}

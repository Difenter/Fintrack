import { Inject } from '@nestjs/common'
import type { IQueryHandler } from '@nestjs/cqrs'
import { QueryHandler } from '@nestjs/cqrs'

import type { TransactionDto } from '@fintrack/contracts'
import type { TransactionRepository } from '@fintrack/domain'

import {
  TRANSACTION_REPOSITORY,
} from '../../../../common/providers/transaction-repository.provider.js'
import { ListTransactionsQuery } from '../list-transactions.query.js'

@QueryHandler(ListTransactionsQuery)
export class ListTransactionsHandler
  implements IQueryHandler<ListTransactionsQuery, TransactionDto[]>
{
  constructor(
    @Inject(TRANSACTION_REPOSITORY)
    private readonly transactionRepo: TransactionRepository,
  ) {}

  async execute(query: ListTransactionsQuery): Promise<TransactionDto[]> {
    if (query.accountId) {
      return this.transactionRepo.findAllByAccountId(query.accountId) as Promise<TransactionDto[]>
    }
    return this.transactionRepo.findAllByUserId(query.userId) as Promise<TransactionDto[]>
  }
}

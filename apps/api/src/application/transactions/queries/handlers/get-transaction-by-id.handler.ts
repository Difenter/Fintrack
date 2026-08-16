import { Inject } from '@nestjs/common'
import type { IQueryHandler } from '@nestjs/cqrs'
import { QueryHandler } from '@nestjs/cqrs'
import type { TransactionDto } from '@fintrack/contracts'
import { NotFoundError, type TransactionRepository } from '@fintrack/domain'

import {
  TRANSACTION_REPOSITORY,
} from '../../../../common/providers/transaction-repository.provider.js'
import { GetTransactionByIdQuery } from '../get-transaction-by-id.query.js'

@QueryHandler(GetTransactionByIdQuery)
export class GetTransactionByIdHandler
  implements IQueryHandler<GetTransactionByIdQuery, TransactionDto>
{
  constructor(
    @Inject(TRANSACTION_REPOSITORY)
    private readonly transactionRepo: TransactionRepository,
  ) {}

  async execute(query: GetTransactionByIdQuery): Promise<TransactionDto> {
    const tx = await this.transactionRepo.findById(query.id)
    if (!tx) throw new NotFoundError('Transaction', query.id)
    return tx as TransactionDto
  }
}

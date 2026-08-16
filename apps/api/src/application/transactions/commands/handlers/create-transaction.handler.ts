import { Inject } from '@nestjs/common'
import type { ICommandHandler } from '@nestjs/cqrs'
import { CommandHandler } from '@nestjs/cqrs'
import { uuidv7 } from 'uuidv7'

import type { TransactionDto } from '@fintrack/contracts'
import type { TransactionRepository } from '@fintrack/domain'

import {
  TRANSACTION_REPOSITORY,
} from '../../../../common/providers/transaction-repository.provider.js'
import { CreateTransactionCommand } from '../create-transaction.command.js'

@CommandHandler(CreateTransactionCommand)
export class CreateTransactionHandler
  implements ICommandHandler<CreateTransactionCommand, TransactionDto>
{
  constructor(
    @Inject(TRANSACTION_REPOSITORY)
    private readonly transactionRepo: TransactionRepository,
  ) {}

  async execute(command: CreateTransactionCommand): Promise<TransactionDto> {
    const transaction = await this.transactionRepo.create({
      id: uuidv7(),
      userId: command.userId,
      accountId: command.input.accountId,
      toAccountId: command.input.toAccountId ?? null,
      type: command.input.type,
      amount: command.input.amount,
      currency: command.input.currency,
      description: command.input.description ?? null,
      category: command.input.category ?? null,
      date: command.input.date,
    })

    return transaction as TransactionDto
  }
}

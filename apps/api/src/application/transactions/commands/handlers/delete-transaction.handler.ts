import { Inject } from '@nestjs/common'
import type { ICommandHandler } from '@nestjs/cqrs'
import { CommandHandler } from '@nestjs/cqrs'

import type { TransactionRepository } from '@fintrack/domain'

import {
  TRANSACTION_REPOSITORY,
} from '../../../../common/providers/transaction-repository.provider.js'
import { DeleteTransactionCommand } from '../delete-transaction.command.js'

@CommandHandler(DeleteTransactionCommand)
export class DeleteTransactionHandler
  implements ICommandHandler<DeleteTransactionCommand, void>
{
  constructor(
    @Inject(TRANSACTION_REPOSITORY)
    private readonly transactionRepo: TransactionRepository,
  ) {}

  async execute(command: DeleteTransactionCommand): Promise<void> {
    await this.transactionRepo.delete(command.id)
  }
}

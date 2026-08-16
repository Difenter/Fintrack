import { Inject } from '@nestjs/common'
import type { ICommandHandler } from '@nestjs/cqrs'
import { CommandHandler } from '@nestjs/cqrs'

import type { AccountRepository } from '@fintrack/domain'

import {
  ACCOUNT_REPOSITORY,
} from '../../../../common/providers/account-repository.provider.js'
import { DeleteAccountCommand } from '../delete-account.command.js'

@CommandHandler(DeleteAccountCommand)
export class DeleteAccountHandler implements ICommandHandler<DeleteAccountCommand, void> {
  constructor(
    @Inject(ACCOUNT_REPOSITORY)
    private readonly accountRepo: AccountRepository,
  ) {}

  async execute(command: DeleteAccountCommand): Promise<void> {
    await this.accountRepo.delete(command.id)
  }
}

import { Inject } from '@nestjs/common'
import type { ICommandHandler } from '@nestjs/cqrs'
import { CommandHandler } from '@nestjs/cqrs'
import { uuidv7 } from 'uuidv7'

import type { AccountDto } from '@fintrack/contracts'
import type { AccountRepository } from '@fintrack/domain'

import {
  ACCOUNT_REPOSITORY,
} from '../../../../common/providers/account-repository.provider.js'
import { CreateAccountCommand } from '../create-account.command.js'

@CommandHandler(CreateAccountCommand)
export class CreateAccountHandler
  implements ICommandHandler<CreateAccountCommand, AccountDto>
{
  constructor(
    @Inject(ACCOUNT_REPOSITORY)
    private readonly accountRepo: AccountRepository,
  ) {}

  async execute(command: CreateAccountCommand): Promise<AccountDto> {
    const account = await this.accountRepo.create({
      id: uuidv7(),
      userId: command.userId,
      name: command.input.name,
      type: command.input.type,
      currency: command.input.currency ?? 'UAH',
      balance: '0',
      color: command.input.color ?? null,
      icon: command.input.icon ?? null,
    })

    return account as AccountDto
  }
}

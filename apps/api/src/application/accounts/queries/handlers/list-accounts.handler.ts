import { Inject } from '@nestjs/common'
import type { IQueryHandler } from '@nestjs/cqrs'
import { QueryHandler } from '@nestjs/cqrs'

import type { AccountDto } from '@fintrack/contracts'
import type { AccountRepository } from '@fintrack/domain'

import {
  ACCOUNT_REPOSITORY,
} from '../../../../common/providers/account-repository.provider.js'
import { ListAccountsQuery } from '../list-accounts.query.js'

@QueryHandler(ListAccountsQuery)
export class ListAccountsHandler
  implements IQueryHandler<ListAccountsQuery, AccountDto[]>
{
  constructor(
    @Inject(ACCOUNT_REPOSITORY)
    private readonly accountRepo: AccountRepository,
  ) {}

  async execute(query: ListAccountsQuery): Promise<AccountDto[]> {
    return this.accountRepo.findAllByUserId(query.userId) as Promise<AccountDto[]>
  }
}

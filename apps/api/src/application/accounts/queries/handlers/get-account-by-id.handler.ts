import { Inject } from '@nestjs/common'
import type { IQueryHandler } from '@nestjs/cqrs'
import { QueryHandler } from '@nestjs/cqrs'
import type { AccountDto } from '@fintrack/contracts'
import { NotFoundError, type AccountRepository } from '@fintrack/domain'

import {
  ACCOUNT_REPOSITORY,
} from '../../../../common/providers/account-repository.provider.js'
import { GetAccountByIdQuery } from '../get-account-by-id.query.js'

@QueryHandler(GetAccountByIdQuery)
export class GetAccountByIdHandler
  implements IQueryHandler<GetAccountByIdQuery, AccountDto>
{
  constructor(
    @Inject(ACCOUNT_REPOSITORY)
    private readonly accountRepo: AccountRepository,
  ) {}

  async execute(query: GetAccountByIdQuery): Promise<AccountDto> {
    const account = await this.accountRepo.findById(query.id)
    if (!account) throw new NotFoundError('Account', query.id)
    return account as AccountDto
  }
}

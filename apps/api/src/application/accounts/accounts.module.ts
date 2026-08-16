import { Module } from '@nestjs/common'
import { CqrsModule } from '@nestjs/cqrs'

import {
  AccountRepositoryProvider,
} from '../../common/providers/account-repository.provider.js'
import { CreateAccountHandler } from './commands/handlers/create-account.handler.js'
import { DeleteAccountHandler } from './commands/handlers/delete-account.handler.js'
import { GetAccountByIdHandler } from './queries/handlers/get-account-by-id.handler.js'
import { ListAccountsHandler } from './queries/handlers/list-accounts.handler.js'

const CommandHandlers = [CreateAccountHandler, DeleteAccountHandler]
const QueryHandlers = [ListAccountsHandler, GetAccountByIdHandler]

@Module({
  imports: [CqrsModule],
  providers: [...CommandHandlers, ...QueryHandlers, AccountRepositoryProvider],
  exports: [AccountRepositoryProvider],
})
export class AccountsApplicationModule {}

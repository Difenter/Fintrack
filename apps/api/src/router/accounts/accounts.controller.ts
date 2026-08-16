import { Controller } from '@nestjs/common'
import { CommandBus, QueryBus } from '@nestjs/cqrs'
import { Implement, implement } from '@orpc/nest'

import { appContract } from '@fintrack/contracts'
import type { AccountDto } from '@fintrack/contracts'

import { throwOrpcError } from '../../common/helpers/throw-orpc-error.js'
import { CreateAccountCommand } from '../../application/accounts/commands/create-account.command.js'
import { DeleteAccountCommand } from '../../application/accounts/commands/delete-account.command.js'
import { GetAccountByIdQuery } from '../../application/accounts/queries/get-account-by-id.query.js'
import { ListAccountsQuery } from '../../application/accounts/queries/list-accounts.query.js'

// TODO (Iteration 2): replace this stub with the authenticated user's ID from context
const STUB_USER_ID = 'stub-user-id'

@Controller()
export class AccountsController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  private async executeOrpc<T>(run: () => Promise<T>): Promise<T> {
    try {
      return await run()
    } catch (error) {
      throwOrpcError(error)
    }
  }

  @Implement(appContract.accounts.list)
  list() {
    return implement(appContract.accounts.list).handler(
      async (): Promise<AccountDto[]> =>
        this.executeOrpc(() =>
          this.queryBus.execute<ListAccountsQuery, AccountDto[]>(
            new ListAccountsQuery(STUB_USER_ID),
          ),
        ),
    )
  }

  @Implement(appContract.accounts.getById)
  getById() {
    return implement(appContract.accounts.getById).handler(
      async ({ input }): Promise<AccountDto> =>
        this.executeOrpc(() =>
          this.queryBus.execute<GetAccountByIdQuery, AccountDto>(
            new GetAccountByIdQuery(input.id),
          ),
        ),
    )
  }

  @Implement(appContract.accounts.create)
  create() {
    return implement(appContract.accounts.create).handler(
      async ({ input }): Promise<AccountDto> =>
        this.executeOrpc(() =>
          this.commandBus.execute<CreateAccountCommand, AccountDto>(
            new CreateAccountCommand(input, STUB_USER_ID),
          ),
        ),
    )
  }

  @Implement(appContract.accounts.delete)
  delete() {
    return implement(appContract.accounts.delete).handler(
      async ({ input }): Promise<{ success: boolean }> =>
        this.executeOrpc(async () => {
          await this.commandBus.execute(new DeleteAccountCommand(input.id))
          return { success: true }
        }),
    )
  }
}

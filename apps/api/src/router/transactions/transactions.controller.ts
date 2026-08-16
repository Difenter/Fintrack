import { Controller } from '@nestjs/common'
import { CommandBus, QueryBus } from '@nestjs/cqrs'
import { Implement, implement } from '@orpc/nest'

import { appContract } from '@fintrack/contracts'
import type { TransactionDto } from '@fintrack/contracts'

import { throwOrpcError } from '../../common/helpers/throw-orpc-error.js'
import { CreateTransactionCommand } from '../../application/transactions/commands/create-transaction.command.js'
import { DeleteTransactionCommand } from '../../application/transactions/commands/delete-transaction.command.js'
import { GetTransactionByIdQuery } from '../../application/transactions/queries/get-transaction-by-id.query.js'
import { ListTransactionsQuery } from '../../application/transactions/queries/list-transactions.query.js'

// TODO (Iteration 2): replace this stub with the authenticated user's ID from context
const STUB_USER_ID = 'stub-user-id'

@Controller()
export class TransactionsController {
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

  @Implement(appContract.transactions.list)
  list() {
    return implement(appContract.transactions.list).handler(
      async ({ input }): Promise<TransactionDto[]> =>
        this.executeOrpc(() =>
          this.queryBus.execute<ListTransactionsQuery, TransactionDto[]>(
            new ListTransactionsQuery(STUB_USER_ID, input.accountId),
          ),
        ),
    )
  }

  @Implement(appContract.transactions.getById)
  getById() {
    return implement(appContract.transactions.getById).handler(
      async ({ input }): Promise<TransactionDto> =>
        this.executeOrpc(() =>
          this.queryBus.execute<GetTransactionByIdQuery, TransactionDto>(
            new GetTransactionByIdQuery(input.id),
          ),
        ),
    )
  }

  @Implement(appContract.transactions.create)
  create() {
    return implement(appContract.transactions.create).handler(
      async ({ input }): Promise<TransactionDto> =>
        this.executeOrpc(() =>
          this.commandBus.execute<CreateTransactionCommand, TransactionDto>(
            new CreateTransactionCommand(input, STUB_USER_ID),
          ),
        ),
    )
  }

  @Implement(appContract.transactions.delete)
  delete() {
    return implement(appContract.transactions.delete).handler(
      async ({ input }): Promise<{ success: boolean }> =>
        this.executeOrpc(async () => {
          await this.commandBus.execute(new DeleteTransactionCommand(input.id))
          return { success: true }
        }),
    )
  }
}

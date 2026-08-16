import type { CreateAccountInput } from '@fintrack/contracts'

export class CreateAccountCommand {
  constructor(
    readonly input: CreateAccountInput,
    /** The user creating the account — will come from auth context in Iteration 2 */
    readonly userId: string,
  ) {}
}

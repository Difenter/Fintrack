import type { CreateTransactionInput } from '@fintrack/contracts'

export class CreateTransactionCommand {
  constructor(
    readonly input: CreateTransactionInput,
    readonly userId: string,
  ) {}
}

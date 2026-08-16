export class ListTransactionsQuery {
  constructor(
    readonly userId: string,
    readonly accountId?: string,
  ) {}
}

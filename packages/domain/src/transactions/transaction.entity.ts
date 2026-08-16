export type TransactionType = 'income' | 'expense' | 'transfer'

export interface Transaction {
  id: string
  userId: string
  accountId: string
  /** Populated only for transfers */
  toAccountId: string | null
  type: TransactionType
  /** Decimal string — stored with 4-digit precision */
  amount: string
  currency: string
  description: string | null
  category: string | null
  date: Date
  createdAt: Date
  updatedAt: Date
}

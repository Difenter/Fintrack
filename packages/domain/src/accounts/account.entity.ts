export type AccountType = 'bank' | 'cash' | 'credit_card' | 'investment' | 'crypto'

export type Currency = 'UAH' | 'USD' | 'EUR' | 'GBP'

export interface Account {
  id: string
  userId: string
  name: string
  type: AccountType
  currency: Currency
  /** Decimal string — stored with 4-digit precision, e.g. "1234.5600" */
  balance: string
  color: string | null
  icon: string | null
  createdAt: Date
  updatedAt: Date
}

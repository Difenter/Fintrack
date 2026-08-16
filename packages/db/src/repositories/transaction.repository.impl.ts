import { desc, eq } from 'drizzle-orm'

import type { Transaction, TransactionRepository } from '@fintrack/domain'

import type { DbSession } from '../client.js'
import { transactions } from '../schema/index.js'

export class TransactionRepositoryImpl implements TransactionRepository {
  constructor(private readonly db: DbSession) {}

  async findById(id: string): Promise<Transaction | null> {
    const [row] = await this.db
      .select()
      .from(transactions)
      .where(eq(transactions.id, id))
      .limit(1)
    return (row as Transaction | undefined) ?? null
  }

  async findAllByUserId(userId: string): Promise<Transaction[]> {
    const rows = await this.db
      .select()
      .from(transactions)
      .where(eq(transactions.userId, userId))
      .orderBy(desc(transactions.date))
    return rows as Transaction[]
  }

  async findAllByAccountId(accountId: string): Promise<Transaction[]> {
    const rows = await this.db
      .select()
      .from(transactions)
      .where(eq(transactions.accountId, accountId))
      .orderBy(desc(transactions.date))
    return rows as Transaction[]
  }

  async create(data: Omit<Transaction, 'createdAt' | 'updatedAt'>): Promise<Transaction> {
    const [row] = await this.db.insert(transactions).values(data).returning()
    return row as Transaction
  }

  async delete(id: string): Promise<void> {
    await this.db.delete(transactions).where(eq(transactions.id, id))
  }
}

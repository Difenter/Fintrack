import { eq } from 'drizzle-orm'

import type { Account, AccountRepository } from '@fintrack/domain'

import type { DbSession } from '../client.js'
import { accounts } from '../schema/index.js'

export class AccountRepositoryImpl implements AccountRepository {
  constructor(private readonly db: DbSession) {}

  async findById(id: string): Promise<Account | null> {
    const [row] = await this.db
      .select()
      .from(accounts)
      .where(eq(accounts.id, id))
      .limit(1)
    return (row as Account | undefined) ?? null
  }

  async findAllByUserId(userId: string): Promise<Account[]> {
    const rows = await this.db
      .select()
      .from(accounts)
      .where(eq(accounts.userId, userId))
    return rows as Account[]
  }

  async create(data: Omit<Account, 'createdAt' | 'updatedAt'>): Promise<Account> {
    const [row] = await this.db.insert(accounts).values(data).returning()
    return row as Account
  }

  async update(
    id: string,
    data: Partial<Omit<Account, 'id' | 'userId' | 'createdAt'>>,
  ): Promise<Account | null> {
    const [row] = await this.db
      .update(accounts)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(accounts.id, id))
      .returning()
    return (row as Account | undefined) ?? null
  }

  async delete(id: string): Promise<void> {
    await this.db.delete(accounts).where(eq(accounts.id, id))
  }
}

import type { Account } from './account.entity.js'

export interface AccountRepository {
  findById(id: string): Promise<Account | null>
  findAllByUserId(userId: string): Promise<Account[]>
  create(data: Omit<Account, 'createdAt' | 'updatedAt'>): Promise<Account>
  update(
    id: string,
    data: Partial<Omit<Account, 'id' | 'userId' | 'createdAt'>>,
  ): Promise<Account | null>
  delete(id: string): Promise<void>
}

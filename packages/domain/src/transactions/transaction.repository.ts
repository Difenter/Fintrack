import type { Transaction } from './transaction.entity.js'

export interface TransactionRepository {
  findById(id: string): Promise<Transaction | null>
  findAllByUserId(userId: string): Promise<Transaction[]>
  findAllByAccountId(accountId: string): Promise<Transaction[]>
  create(data: Omit<Transaction, 'createdAt' | 'updatedAt'>): Promise<Transaction>
  delete(id: string): Promise<void>
}

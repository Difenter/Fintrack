import { numeric, pgEnum, pgTable, text, timestamp } from 'drizzle-orm/pg-core'

import { accounts } from './accounts.js'
import { users } from './users.js'

export const transactionTypeEnum = pgEnum('transaction_type', [
  'income',
  'expense',
  'transfer',
])

export const transactions = pgTable('transactions', {
  id: text('id').primaryKey(),
  userId: text('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  accountId: text('account_id')
    .notNull()
    .references(() => accounts.id, { onDelete: 'cascade' }),
  /** Populated for `transfer` type only */
  toAccountId: text('to_account_id').references(() => accounts.id, {
    onDelete: 'set null',
  }),
  type: transactionTypeEnum('type').notNull(),
  amount: numeric('amount', { precision: 19, scale: 4 }).notNull(),
  currency: text('currency').notNull(),
  description: text('description'),
  category: text('category'),
  date: timestamp('date', { withTimezone: true }).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
})

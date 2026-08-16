import { numeric, pgEnum, pgTable, text, timestamp } from 'drizzle-orm/pg-core'

import { users } from './users.js'

export const accountTypeEnum = pgEnum('account_type', [
  'bank',
  'cash',
  'credit_card',
  'investment',
  'crypto',
])

export const currencyEnum = pgEnum('currency', ['UAH', 'USD', 'EUR', 'GBP'])

export const accounts = pgTable('accounts', {
  id: text('id').primaryKey(),
  userId: text('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  type: accountTypeEnum('type').notNull(),
  currency: currencyEnum('currency').notNull().default('UAH'),
  /** Running balance maintained by the application layer */
  balance: numeric('balance', { precision: 19, scale: 4 }).notNull().default('0'),
  color: text('color'),
  icon: text('icon'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
})

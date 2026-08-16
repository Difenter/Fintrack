import { oc } from '@orpc/contract'
import { z } from 'zod'

// ── Schemas ──────────────────────────────────────────────────────────────────

export const TransactionTypeSchema = z.enum(['income', 'expense', 'transfer'])

export const TransactionSchema = z.object({
  id: z.string(),
  userId: z.string(),
  accountId: z.string(),
  toAccountId: z.string().nullable(),
  type: TransactionTypeSchema,
  amount: z.string(),
  currency: z.string(),
  description: z.string().nullable(),
  category: z.string().nullable(),
  date: z.coerce.date(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
})

export const CreateTransactionInputSchema = z.object({
  accountId: z.string(),
  /** Required when type is "transfer" */
  toAccountId: z.string().optional(),
  type: TransactionTypeSchema,
  /** Decimal string, e.g. "150.00" */
  amount: z.string().regex(/^\d+(\.\d{1,4})?$/, 'Must be a positive decimal'),
  currency: z.string().length(3),
  description: z.string().max(500).optional(),
  category: z.string().max(100).optional(),
  date: z.coerce.date(),
})

export const ListTransactionsInputSchema = z.object({
  accountId: z.string().optional(),
})

// ── Exported types ────────────────────────────────────────────────────────────

export type TransactionDto = z.infer<typeof TransactionSchema>
export type CreateTransactionInput = z.infer<typeof CreateTransactionInputSchema>
export type ListTransactionsInput = z.infer<typeof ListTransactionsInputSchema>

// ── Contract ──────────────────────────────────────────────────────────────────

export const transactionsContract = {
  list: oc
    .input(ListTransactionsInputSchema)
    .output(z.array(TransactionSchema)),

  getById: oc
    .input(z.object({ id: z.string() }))
    .output(TransactionSchema),

  create: oc
    .input(CreateTransactionInputSchema)
    .output(TransactionSchema),

  delete: oc
    .input(z.object({ id: z.string() }))
    .output(z.object({ success: z.boolean() })),
}

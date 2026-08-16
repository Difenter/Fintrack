import { oc } from '@orpc/contract'
import { z } from 'zod'

// ── Schemas ──────────────────────────────────────────────────────────────────

export const AccountTypeSchema = z.enum(['bank', 'cash', 'credit_card', 'investment', 'crypto'])
export const CurrencySchema = z.enum(['UAH', 'USD', 'EUR', 'GBP'])

export const AccountSchema = z.object({
  id: z.string(),
  userId: z.string(),
  name: z.string(),
  type: AccountTypeSchema,
  currency: CurrencySchema,
  balance: z.string(),
  color: z.string().nullable(),
  icon: z.string().nullable(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
})

export const CreateAccountInputSchema = z.object({
  name: z.string().min(1).max(100),
  type: AccountTypeSchema,
  currency: CurrencySchema.default('UAH'),
  color: z.string().optional(),
  icon: z.string().optional(),
})

export const UpdateAccountInputSchema = z.object({
  id: z.string(),
  name: z.string().min(1).max(100).optional(),
  color: z.string().optional(),
  icon: z.string().optional(),
})

// ── Exported types ────────────────────────────────────────────────────────────

export type AccountDto = z.infer<typeof AccountSchema>
export type CreateAccountInput = z.infer<typeof CreateAccountInputSchema>
export type UpdateAccountInput = z.infer<typeof UpdateAccountInputSchema>

// ── Contract ──────────────────────────────────────────────────────────────────

export const accountsContract = {
  list: oc.output(z.array(AccountSchema)),

  getById: oc
    .input(z.object({ id: z.string() }))
    .output(AccountSchema),

  create: oc
    .input(CreateAccountInputSchema)
    .output(AccountSchema),

  update: oc
    .input(UpdateAccountInputSchema)
    .output(AccountSchema),

  delete: oc
    .input(z.object({ id: z.string() }))
    .output(z.object({ success: z.boolean() })),
}

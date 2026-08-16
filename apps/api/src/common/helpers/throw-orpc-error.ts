import { Logger } from '@nestjs/common'
import { ORPCError } from '@orpc/server'

import { DomainError, ForbiddenError, NotFoundError } from '@fintrack/domain'

const logger = new Logger('throwOrpcError')

function logInternalError(error: unknown): void {
  if (error instanceof Error) {
    logger.error(error.message, error.stack)
  } else {
    logger.error(`Unknown error: ${String(error)}`)
  }
}

/**
 * Re-throws any error as a typed oRPC error.
 *
 * Mapping:
 *   ORPCError              → re-thrown as-is (already typed)
 *   NotFoundError          → 404 NOT_FOUND
 *   ForbiddenError         → 403 FORBIDDEN
 *   DomainError.forbidden  → 403 FORBIDDEN
 *   DomainError (default)  → 400 BAD_REQUEST
 *   anything else          → 500 INTERNAL_SERVER_ERROR (logged)
 */
export function throwOrpcError(error: unknown): never {
  if (error instanceof ORPCError) {
    if (error.code === 'INTERNAL_SERVER_ERROR') logInternalError(error)
    throw error
  }

  if (error instanceof NotFoundError) {
    throw new ORPCError('NOT_FOUND', { message: error.message })
  }

  if (error instanceof ForbiddenError || (error instanceof DomainError && error.forbidden)) {
    throw new ORPCError('FORBIDDEN', { message: error.message })
  }

  if (error instanceof DomainError) {
    throw new ORPCError('BAD_REQUEST', { message: error.message })
  }

  logInternalError(error)
  throw new ORPCError('INTERNAL_SERVER_ERROR')
}

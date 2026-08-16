/**
 * Base class for all domain errors.
 *
 * Throw a DomainError (or a subclass) inside CQRS handlers when a business
 * rule is violated. The throwOrpcError() helper in apps/api converts these
 * automatically into typed oRPC responses so the client receives the correct
 * HTTP status code and message.
 *
 * Convention:
 *   - Use UPPER_SNAKE_CASE codes that read like constants: 'INSUFFICIENT_BALANCE'
 *   - Keep messages human-readable (they may be shown to the user)
 *   - Extend DomainError per domain rather than using it directly where possible
 *
 * Mapping (see throwOrpcError.ts):
 *   DomainError (default) → 400 BAD_REQUEST
 *   Subclass with forbidden=true → 403 FORBIDDEN
 */
export class DomainError extends Error {
  /**
   * Set to true in a subclass to map this error to 403 FORBIDDEN instead of
   * the default 400 BAD_REQUEST.
   */
  readonly forbidden: boolean = false

  constructor(
    readonly code: string,
    message: string,
  ) {
    super(message)
    this.name = 'DomainError'
  }
}

/**
 * Convenience subclass for resource-not-found cases.
 * Maps to 404 NOT_FOUND via throwOrpcError().
 */
export class NotFoundError extends DomainError {
  readonly notFound: boolean = true

  constructor(resource: string, id?: string) {
    super('NOT_FOUND', id ? `${resource} with id "${id}" not found` : `${resource} not found`)
    this.name = 'NotFoundError'
  }
}

/**
 * Convenience subclass for access-denied cases.
 * Maps to 403 FORBIDDEN via throwOrpcError().
 */
export class ForbiddenError extends DomainError {
  readonly forbidden: boolean = true

  constructor(message: string) {
    super('FORBIDDEN', message)
    this.name = 'ForbiddenError'
  }
}

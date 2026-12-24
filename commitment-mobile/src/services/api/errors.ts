/**
 * Service: Errors
 * Error types shared by the API services.
 */

/** Error whose message is shown to the user. */
export class UserFacingError extends Error {}

/** Error for features not yet connected. */
export class ServiceNotConfiguredError extends UserFacingError {}

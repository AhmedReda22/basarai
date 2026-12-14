import { isClerkAPIResponseError } from '@clerk/nextjs/errors'

const FALLBACK = 'Something went wrong. Please try again.'

/** User-facing message for an error thrown or returned by a Clerk call. */
export function clerkMessage(err: unknown): string {
  if (isClerkAPIResponseError(err)) {
    return err.errors[0]?.longMessage ?? err.errors[0]?.message ?? FALLBACK
  }
  if (err && typeof err === 'object' && 'longMessage' in err) {
    const { longMessage } = err as { longMessage?: unknown }
    if (typeof longMessage === 'string' && longMessage) return longMessage
  }
  return FALLBACK
}

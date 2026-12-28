import { ApiError } from './auth.api';

const FALLBACK = 'We could not log you in. Please try again.';

/**
 * One safe sentence for a refused login. The server's own text is never shown, and a wrong
 * password reads the same as an unknown email.
 */
export function loginErrorText(error: unknown): string {
  if (!(error instanceof ApiError)) return FALLBACK;
  if (error.code === 'EMAIL_NOT_VERIFIED') {
    return 'Confirm your email address first. TaskMagix has sent you an email with a code.';
  }
  if (error.code === 'account_off') return 'This account is turned off. Ask TaskMagix support.';
  if (error.status === 401) return 'Email or password is not correct.';
  if (error.status === 429) return 'Too many tries. Wait a few minutes, then try again.';
  if (error.status === 0 || error.status >= 500) {
    return 'TaskMagix cannot be reached right now. Check your connection and try again.';
  }
  return FALLBACK;
}

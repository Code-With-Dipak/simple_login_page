import { describe, expect, it } from 'vitest';
import { ApiError } from './auth.api';
import { loginErrorText } from './login-errors';

describe('loginErrorText', () => {
  it.each([
    [401, 'INVALID_EMAIL_OR_PASSWORD', /not correct/],
    [403, 'EMAIL_NOT_VERIFIED', /Confirm your email/],
    [403, 'account_off', /turned off/],
    [429, 'error', /Too many tries/],
    [500, 'error', /cannot be reached/],
    [0, 'network_error', /cannot be reached/],
    [403, 'INVALID_ORIGIN', /could not log you in/],
  ])('status %i with code %s', (status, code, expected) => {
    expect(loginErrorText(new ApiError(status, code))).toMatch(expected);
  });

  it('never shows the text of an unknown error', () => {
    expect(loginErrorText(new Error('secret detail'))).not.toContain('secret');
  });
});

import { describe, expect, it } from 'vitest';
import { loginSchema } from './login.schema';

const messages = (values: unknown) =>
  loginSchema.safeParse(values).error?.issues.map((issue) => issue.message) ?? [];

describe('loginSchema', () => {
  it('removes spaces around the email and keeps the password exactly as typed', () => {
    expect(loginSchema.parse({ email: '  a@b.com ', password: ' x ' })).toEqual({
      email: 'a@b.com',
      password: ' x ',
    });
  });

  it.each(['', '   '])('asks for the email when it is %j, with one message', (email) => {
    expect(messages({ email, password: 'x' })).toEqual(['Enter your email address.']);
  });

  it.each(['abc', 'a@', '@b.com', 'a b@c.com'])('refuses the email %j', (email) => {
    expect(messages({ email, password: 'x' })).toEqual([
      'Enter a valid email address, like name@company.com.',
    ]);
  });

  it('asks for the password', () => {
    expect(messages({ email: 'a@b.com', password: '' })).toEqual(['Enter your password.']);
  });
});

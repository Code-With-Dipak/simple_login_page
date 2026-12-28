import { API_BASE_URL } from '@/lib/config';
import type { LoginValues } from './login.schema';

/** The existing TaskMagix routes. The login itself is a cookie the server sets and the browser keeps. */
const SIGN_IN = '/auth/sign-in/email';
const SIGN_OUT = '/auth/sign-out';
const ME = '/me';

const TIMEOUT_MS = 15_000;

/** A failed call. `status` is 0 when the server could not be reached. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
  ) {
    super(`TaskMagix API: ${status} ${code}`);
    this.name = 'ApiError';
  }
}

async function request(path: string, body?: unknown): Promise<unknown> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/v1${path}`, {
      method: body === undefined ? 'GET' : 'POST',
      headers: {
        Accept: 'application/json',
        ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      credentials: 'include',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    throw new ApiError(0, 'network_error');
  }
  const answer: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(response.status, (answer as { code?: string } | null)?.code ?? 'error');
  }
  return answer;
}

export interface Session {
  email: string;
}

/** `two_factor`: the password was right, but the account also asks for a 2-step code. */
export async function signIn(values: LoginValues): Promise<'signed_in' | 'two_factor'> {
  const answer = (await request(SIGN_IN, values)) as { twoFactorRedirect?: boolean } | null;
  return answer?.twoFactorRedirect ? 'two_factor' : 'signed_in';
}

/** Who is logged in, or null when nobody is. */
export async function getSession(): Promise<Session | null> {
  try {
    const answer = (await request(ME)) as { data: Session };
    return { email: answer.data.email };
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null;
    throw error;
  }
}

export async function signOut(): Promise<void> {
  await request(SIGN_OUT, {});
}

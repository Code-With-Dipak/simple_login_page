'use client';

import { CircleCheck, Loader2, ShieldCheck } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { TASKMAGIX_URL } from '@/lib/config';
import { ApiError, getSession, signIn, signOut } from './auth.api';
import { loginErrorText } from './login-errors';
import { LoginForm } from './LoginForm';
import type { LoginValues } from './login.schema';

type View =
  | { name: 'checking' }
  | { name: 'form' }
  | { name: 'two_factor' }
  | { name: 'signed_in'; email: string };

function Message({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      {icon}
      <div role="status">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      </div>
      {children}
    </div>
  );
}

/** Shows the right thing for this browser: the form, the 2-step note, or who is logged in. */
export function LoginScreen() {
  const [view, setView] = useState<View>({ name: 'checking' });

  useEffect(() => {
    let isCurrent = true;
    getSession()
      // The server cannot be reached: show the form, sending it explains the problem.
      .catch(() => null)
      .then((session) => {
        if (!isCurrent) return;
        setView(session ? { name: 'signed_in', email: session.email } : { name: 'form' });
      });
    return () => {
      isCurrent = false;
    };
  }, []);

  async function login(values: LoginValues): Promise<string | null> {
    try {
      if ((await signIn(values)) === 'two_factor') {
        setView({ name: 'two_factor' });
        return null;
      }
      // Only the server's session proves the login: a browser that blocks cookies has none.
      const session = await getSession();
      if (!session) return 'Your browser did not keep the login. Allow cookies and try again.';
      setView({ name: 'signed_in', email: session.email });
      return null;
    } catch (error) {
      return loginErrorText(error);
    }
  }

  switch (view.name) {
    case 'checking':
      return (
        <p role="status" className="flex items-center justify-center gap-2 py-10 text-sm text-muted-foreground">
          <Loader2 aria-hidden className="h-4 w-4 animate-spin motion-reduce:animate-none" />
          Checking your login…
        </p>
      );
    case 'two_factor':
      return (
        <Message
          icon={<ShieldCheck aria-hidden className="h-10 w-10 text-primary" />}
          title="One more step"
        >
          <p className="text-sm text-muted-foreground">
            This account uses 2-step login. Log in on the TaskMagix website to enter your code.
          </p>
          {TASKMAGIX_URL && (
            <a href={`${TASKMAGIX_URL}/login`} className="text-sm font-medium text-primary underline">
              Open TaskMagix
            </a>
          )}
          <Button variant="secondary" onClick={() => setView({ name: 'form' })}>
            Use another account
          </Button>
        </Message>
      );
    case 'signed_in':
      return <SignedIn email={view.email} onSignedOut={() => setView({ name: 'form' })} />;
    case 'form':
      return (
        <>
          <h1 className="text-2xl font-semibold tracking-tight">Log in to TaskMagix</h1>
          <p className="mb-6 mt-1.5 text-sm text-muted-foreground">
            Use the email and password of your TaskMagix account.
          </p>
          <LoginForm onLogin={login} />
        </>
      );
  }
}

function SignedIn({ email, onSignedOut }: { email: string; onSignedOut: () => void }) {
  const [isBusy, setIsBusy] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  async function logOut() {
    setIsBusy(true);
    setHasFailed(false);
    try {
      await signOut();
      onSignedOut();
    } catch (error) {
      // 401: the login had already ended.
      if (error instanceof ApiError && error.status === 401) return onSignedOut();
      setHasFailed(true);
      setIsBusy(false);
    }
  }

  return (
    <Message
      icon={<CircleCheck aria-hidden className="h-10 w-10 text-primary" />}
      title="You are logged in"
    >
      <p className="break-all text-sm text-muted-foreground">{email}</p>
      {hasFailed && (
        <p role="alert" className="text-sm text-danger">
          We could not log you out. Please try again.
        </p>
      )}
      <Button variant="secondary" loading={isBusy} onClick={logOut}>
        Log out
      </Button>
    </Message>
  );
}

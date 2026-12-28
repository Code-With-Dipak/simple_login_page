import { Check } from 'lucide-react';
import Image from 'next/image';
import type { ReactNode } from 'react';

const POINTS = [
  'Your tasks and projects in one place',
  'Start and stop a timer with one click',
  'The end-of-day report writes itself',
];

function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5 text-xl font-semibold tracking-tight">
      <Image src="/logo-mark.svg" alt="" width={440} height={308} priority className="h-8 w-auto" />
      TaskMagix
    </span>
  );
}

/** The page frame: a brand panel beside the form on a desktop, only the logo above it on a phone. */
export function LoginLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-svh lg:grid-cols-[minmax(0,1.1fr)_minmax(420px,0.9fr)]">
      <aside
        aria-label="About TaskMagix"
        className="brand-panel hidden flex-col justify-between p-12 lg:flex"
      >
        <Logo />
        <div className="max-w-md">
          <p className="text-4xl font-bold leading-tight tracking-tight">
            Plan the work. <span className="brand-text">Do the work.</span>
          </p>
          <ul className="mt-8 flex flex-col gap-3 text-muted-foreground">
            {POINTS.map((point) => (
              <li key={point} className="flex items-center gap-3">
                <Check aria-hidden className="h-4 w-4 shrink-0 text-primary" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-muted-foreground">Uses your existing TaskMagix account.</p>
      </aside>

      <main className="flex flex-col items-center justify-center gap-8 px-4 py-10 sm:px-8">
        <div className="lg:hidden">
          <Logo />
        </div>
        <div className="card w-full max-w-md p-6 sm:p-8">{children}</div>
      </main>
    </div>
  );
}

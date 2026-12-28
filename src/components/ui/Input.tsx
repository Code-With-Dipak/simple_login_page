import type { ComponentProps } from 'react';

/** Text is 16 px on phones, so iOS does not zoom into the field. */
export function Input({ className = '', ...props }: ComponentProps<'input'>) {
  return (
    <input
      className={`h-11 w-full rounded-xl border border-border bg-background px-3 text-base transition-colors placeholder:text-muted-foreground hover:border-ring aria-[invalid=true]:border-danger sm:text-sm ${className}`}
      {...props}
    />
  );
}

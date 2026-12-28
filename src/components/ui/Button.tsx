'use client';

import { Loader2 } from 'lucide-react';
import type { ButtonHTMLAttributes } from 'react';

const VARIANTS = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
  secondary: 'border border-border bg-surface text-foreground hover:bg-muted',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof VARIANTS;
  /**
   * Shows a spinner and ignores clicks. Uses `aria-disabled`, not `disabled`: a disabled button
   * loses the keyboard focus.
   */
  loading?: boolean;
}

export function Button({
  variant = 'primary',
  loading = false,
  type = 'button',
  className = '',
  onClick,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      onClick={(event) => {
        if (loading) event.preventDefault();
        else onClick?.(event);
      }}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-medium transition-colors aria-disabled:cursor-wait aria-disabled:opacity-70 ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {loading && (
        <Loader2 aria-hidden className="h-4 w-4 animate-spin motion-reduce:animate-none" />
      )}
      {children}
    </button>
  );
}

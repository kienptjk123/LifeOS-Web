'use client';
import type { ComponentProps } from 'react';
import { LoaderCircle } from 'lucide-react';
import { Button as Base } from '@/components/ui/button';
export type ButtonProps = Omit<ComponentProps<typeof Base>, 'variant' | 'asChild'> & {
  loading?: boolean;
  variant?: 'primary' | 'outline' | 'ghost' | 'destructive';
};
export function Button({ loading, disabled, variant = 'primary', children, ...props }: ButtonProps) {
  return (
    <Base
      type="button"
      {...props}
      variant={variant === 'primary' ? 'default' : variant}
      disabled={disabled || loading}
      aria-busy={!!loading}
    >
      {loading && <LoaderCircle aria-hidden className="animate-spin" />}
      {children}
    </Base>
  );
}

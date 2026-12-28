'use client';
import { cloneElement, type ReactElement, type ComponentProps } from 'react';
import { LoaderCircle } from 'lucide-react';
import { Button as Base } from '@/components/ui/button';
import { Input as Text } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card as Panel } from '@/components/ui/card';
import { cn } from '@/lib/utils';
export {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog';
export { Select, SelectContent, SelectTrigger, SelectItem, SelectValue } from '@/components/ui/select';
type Props = Omit<ComponentProps<typeof Base>, 'variant' | 'asChild'> & {
  loading?: boolean;
  variant?: 'primary' | 'outline' | 'ghost' | 'destructive';
};
export function Button({ loading, disabled, variant = 'primary', children, ...props }: Props) {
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
export function Input({ className, ...props }: ComponentProps<typeof Text>) {
  return <Text {...props} className={cn('h-11 px-3', className)} />;
}
export function Card({ className, ...props }: ComponentProps<typeof Panel>) {
  return <Panel {...props} className={cn('p-6 sm:p-9 rounded-3xl', className)} />;
}
export function FormField({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactElement<Record<string, unknown>>;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      {cloneElement(children, { id, 'aria-invalid': !!error, 'aria-describedby': error ? id + '-error' : undefined })}
      {error && (
        <span id={id + '-error'} role="alert" className="text-sm text-destructive">
          {error}
        </span>
      )}
    </div>
  );
}

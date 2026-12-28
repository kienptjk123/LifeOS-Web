'use client';
import type { ComponentProps } from 'react';
import { Input as Base } from '@/components/ui/input';
import { cn } from '@/lib/utils';
export type InputProps = ComponentProps<typeof Base>;
export function Input({ className, ...props }: InputProps) {
  return <Base {...props} className={cn('h-11 px-3', className)} />;
}

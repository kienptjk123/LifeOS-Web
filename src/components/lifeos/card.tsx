'use client';
import type { ComponentProps } from 'react';
import { Card as Base } from '@/components/ui/card';
import { cn } from '@/lib/utils';
export type CardProps = ComponentProps<typeof Base>;
export function Card({ className, ...props }: CardProps) {
  return <Base {...props} className={cn('p-6 sm:p-9 rounded-3xl', className)} />;
}

'use client';
import type { ComponentProps } from 'react';
import { Label as Base } from '@/components/ui/label';

export type LabelProps = ComponentProps<typeof Base>;
export function Label(props: LabelProps) {
  return <Base {...props} />;
}

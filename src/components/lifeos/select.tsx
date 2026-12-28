'use client';
import type { ComponentProps } from 'react';
import { Select as Base } from '@/components/ui/select';
export { SelectContent, SelectTrigger, SelectItem, SelectValue } from '@/components/ui/select';
export type SelectProps = ComponentProps<typeof Base>;
export function Select(props: SelectProps) {
  return <Base {...props} />;
}

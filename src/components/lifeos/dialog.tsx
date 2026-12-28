'use client';
import type { ComponentProps } from 'react';
import { Dialog as Base } from '@/components/ui/dialog';
export { DialogContent, DialogTrigger, DialogTitle, DialogDescription, DialogClose } from '@/components/ui/dialog';
export type DialogProps = ComponentProps<typeof Base>;
export function Dialog(props: DialogProps) {
  return <Base {...props} />;
}

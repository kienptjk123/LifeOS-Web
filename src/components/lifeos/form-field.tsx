'use client';
import { cloneElement, type ReactElement } from 'react';
import { Label } from './label';
export type FormFieldProps = {
  id: string;
  label: string;
  error?: string;
  children: ReactElement<Record<string, unknown>>;
};
export function FormField({ id, label, error, children }: FormFieldProps) {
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

import { createRef } from 'react';
import { it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { Button, Input, FormField, Label, Dialog, Select, Card } from './index';
import { Button as DirectButton } from './button';
it('preserves the public API, refs and accessible field errors', () => {
  expect(Button).toBe(DirectButton);
  for (const component of [Label, Dialog, Select, Card]) expect(component).toBeDefined();
  const input = createRef<HTMLInputElement>();
  const button = createRef<HTMLButtonElement>();
  const view = render(
    <>
      <FormField id="test" label="Name" error="Required">
        <Input ref={input} />
      </FormField>
      <DirectButton ref={button} loading>
        Save
      </DirectButton>
    </>,
  );
  expect(input.current === view.getByLabelText('Name')).toBe(true);
  expect(input.current?.getAttribute('aria-describedby')).toBe(view.getByRole('alert').id);
  expect(button.current?.disabled).toBe(true);
  expect(button.current?.getAttribute('aria-busy')).toBe('true');
  view.unmount();
});

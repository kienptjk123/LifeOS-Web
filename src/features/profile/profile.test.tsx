import { it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient } from '@tanstack/react-query';
import { localTime } from '@/lib/date';
import { Providers } from '@/providers/query';
import { Profile } from './profile';
import { profileKey } from './model';
it('isolates workspace cache and converts UTC', () => {
  const client = new QueryClient();
  client.setQueryData(profileKey('a'), 42);
  expect(client.getQueryData(profileKey('b'))).toBeUndefined();
  expect(localTime('2026-01-01T17:00:00Z', 'Asia/Ho_Chi_Minh')).toBe('00:00 · 02/01/2026');
});
it('validates, saves, toggles theme and restores dialog focus', async () => {
  const user = userEvent.setup();
  render(
    <Providers>
      <Profile />
    </Providers>,
  );
  await user.click(screen.getByLabelText('Đổi giao diện'));
  expect(document.documentElement.classList.contains('dark')).toBe(true);
  const trigger = screen.getByText('Đặt lại');
  await user.click(trigger);
  expect(screen.getByRole('dialog')).toBeTruthy();
  await user.keyboard('{Escape}');
  await waitFor(() => expect(document.activeElement === trigger).toBe(true));
  const field = screen.getByLabelText('Email');
  await user.clear(field);
  await user.type(field, 'bad');
  const save = screen.getByText('Lưu thay đổi') as HTMLButtonElement;
  await user.click(save);
  expect(await screen.findByText('Email không hợp lệ')).toBeTruthy();
  expect(screen.queryByRole('status')).toBeNull();
  await user.clear(field);
  await user.type(field, 'demo@example.com');
  await user.click(save);
  expect(save.disabled).toBe(true);
  expect(await screen.findByRole('status')).toBeTruthy();
  expect(screen.getByText('demo@example.com')).toBeTruthy();
}, 15000);

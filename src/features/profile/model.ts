import { z } from 'zod';
import pick from 'lodash/pick';
export const schema = z.object({
  name: z.string().trim().min(1, 'Nhập tên hiển thị'),
  email: z.string().trim().email('Email không hợp lệ'),
  zone: z.enum(['Asia/Ho_Chi_Minh', 'Asia/Tokyo', 'Europe/London']),
});
export type ProfileData = z.infer<typeof schema>;
export const profileKey = (workspace: string) => ['profile', workspace] as const;
export const initial: ProfileData = { name: 'Minh Anh', email: 'anh@example.com', zone: 'Asia/Ho_Chi_Minh' };
export async function saveDraft(data: ProfileData) {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return { ...pick(data, ['name', 'email', 'zone'] as const), saved: new Date().toISOString() };
}

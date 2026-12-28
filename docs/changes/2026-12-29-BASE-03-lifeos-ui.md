# LifeOS Web · BASE-03 · Nền tảng giao diện

**Đã triển khai** · Bản 1 · 2026-12-29

## Quy ước frontend đề xuất

Mục tiêu của v0.1.0 là để lập trình viên dựng biểu mẫu và màn hình từ cùng một bộ UI. Mọi đường dẫn dưới đây tính từ LifeOS-Web. Các ví dụ mô tả API dự kiến.

| Nhu cầu | Công cụ và nơi đặt | Quy tắc |
| --- | --- | --- |
| Routing | Next.js App Router, TypeScript, src/app | Trang ghép các feature. Chỉ đặt ranh giới client tại phần cần tương tác. |
| Trạng thái UI | zustand, src/stores hoặc src/features/<feature>/stores | Dùng cho sidebar và tùy chọn chia sẻ. Giữ trạng thái đơn giản tại component. |
| Dữ liệu API | @tanstack/react-query, src/providers và src/features/<feature>/api | Tạo QueryClient ổn định, tách query key theo workspace và bộ lọc. Sau mutation làm mới đúng key. Không sao chép cache sang Zustand. |
| Biểu mẫu | react-hook-form, zod, @hookform/resolvers | Đặt schema tại feature, nối bằng zodResolver và suy ra kiểu bằng z.infer. Hiển thị lỗi tiếng Việt cạnh trường. |
| Ngày giờ | dayjs, src/lib/date.ts | Dùng plugin UTC và timezone, hiển thị theo múi giờ workspace. Giữ ngày thuần lịch riêng với thời điểm UTC. |
| Tiện ích | lodash, @types/lodash | Import theo hàm như lodash/debounce. Hủy debounce khi unmount. |
| Giao diện | Tailwind CSS, shadcn/ui, lucide-react, clsx, tailwind-merge, class-variance-authority | Quy định màu theo vai trò, typography, khoảng cách, bo góc và trạng thái focus trong theme LifeOS. |

## Ranh giới component

- src/components/ui/ chứa mã nền do shadcn sinh. Chỉ lớp LifeOS được dùng trực tiếp. Kiểm tra diff trước khi cập nhật mã nền.
- src/components/lifeos/ chứa Button, Input, FormField, Select, Dialog và Card. Tùy biến variant, kích thước, loading, disabled và giao diện sáng/tối. Giữ ref, thuộc tính aria và điều khiển bàn phím. FormField liên kết nhãn, mô tả và lỗi với input.
- src/components/lifeos/index.ts xuất các component công khai. Giữ ranh giới client theo component. ESLint chặn import trực tiếp mã nền từ app, layouts và features, kể cả đường dẫn tương đối.
- src/features/ chứa hành vi nghiệp vụ. Component dùng chung không phụ thuộc API của feature.

Ví dụ sử dụng trong form lưu hồ sơ

```tsx
import { Button, Input } from '@/components/lifeos';

<Input id="email" type="email" {...register('email')} />
<Button type="submit" loading={isSubmitting}>Lưu thay đổi</Button>
```

## Triển khai sau duyệt

1. Kiểm tra phiên bản tương thích và giữ Husky, Commitlint, ESLint hiện có. Tạo Next.js trong repo hiện tại, cập nhật package.json, lockfile và cấu hình build.
2. Tạo provider, store, helper và lớp UI như trên. Dùng form hồ sơ với dữ liệu giả để kiểm tra tích hợp. Không thay đổi API, DB hoặc triển khai xác thực thật.
3. Viết hướng dẫn lâu dài tại docs/architecture/frontend.md và docs/architecture/lifeos-ui.md, liên kết từ README. Ghi cả cách thêm component mới và ví dụ form.
4. Chạy npm ci, lint, kiểm tra kiểu, test và build. Kiểm tra email sai chặn submit, loading tránh gửi lặp, Dialog trả focus, chuyển theme, cache cách ly hai workspace, đổi múi giờ và import sai bị lint chặn. Ghi lệnh và kết quả thực tế khi bàn giao.

## Git và rủi ro

Push đầu tiên lên LifeOS-Web origin/main sau khi kiểm thử. HEAD lúc lập kế hoạch là d8e0329. Đề xuất bao gồm bộ cấu hình npm, lint và hook FE hiện chưa commit để clone mới có thể chạy. Tách thay đổi ngoài phạm vi. Nếu lỗi build hoặc xung đột phiên bản, dừng push và sửa. Nếu cần quay lui sau phát hành, revert commit Web và đồng bộ lại gitlink.

## Lịch sử duyệt và bàn giao

Người dùng duyệt bản 1 ngày 2026-12-29.

Đã thêm src/app, src/components, src/features/profile, src/providers, src/stores, src/lib và cấu hình Node. Xem [kiến trúc](../architecture/frontend.md) và [UI](../architecture/lifeos-ui.md). Chạy npm ci rồi npm run dev để thử. Không có thay đổi backend. Dữ liệu demo mất khi tải lại trang.

npm ci, npm run lint, npm run typecheck và npm run build đều thành công. npm test đạt 2/2 trên jsdom, gồm cache, múi giờ, form, focus dialog và theme. ESLint chặn ví dụ import tương đối trực tiếp từ components/ui. Chưa kiểm tra giao diện trên thiết bị thật. Tra commit bằng git log theo đường dẫn hồ sơ này.

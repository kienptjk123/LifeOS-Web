# LifeOS UI

Các màn hình dùng API công khai từ [LifeOS](../../src/components/lifeos/index.ts). Chỉ lớp này và các thành phần nền mới được import trực tiếp từ src/components/ui. Mã nền lấy từ registry shadcn/ui new-york-v4, xem [giấy phép](../../SHADCN-LICENSE.txt).

```tsx
import { Button } from '@/components/lifeos/button';
import { FormField, Input } from '@/components/lifeos';

<FormField id="email" label="Email" error={errors.email?.message}>
  <Input type="email" {...register('email')} />
</FormField>
<Button type="submit" variant="primary" loading={isSubmitting}>Lưu</Button>
```

FormField nhận một control và gắn id, aria-invalid, aria-describedby. Button mặc định type button, hỗ trợ primary, outline, ghost, destructive. Dùng DialogTitle, DialogDescription và nút có nhãn rõ ràng. Select dùng SelectTrigger, SelectValue, SelectContent và SelectItem. Xem biểu mẫu đầy đủ trong src/features/profile/profile.tsx.

## Thêm component

Đưa mã nền đã rà soát vào src/components/ui, kiểm tra diff và dependency trước khi cập nhật. Mỗi file nền có một file cùng tên trong [lifeos](../../src/components/lifeos), ví dụ [button.tsx](../../src/components/lifeos/button.tsx). Đặt kiểu props và tùy chỉnh tại đó. Các phần ghép Dialog và Select nằm trong module tương ứng. FormField dùng Label qua import tương đối. Nội bộ không import qua index.ts để tránh vòng phụ thuộc.

Chỉ khai báo export trong index.ts. Màn hình có thể dùng đường dẫn riêng như ví dụ trên hoặc dùng `import { Button } from '@/components/lifeos'`. Giữ ref và props trợ năng. Dùng token ngữ nghĩa trong src/app/globals.css, chỉnh màu ở :root và .dark. Kiểm thử tab, Escape, focus, loading, disabled và cả hai theme. Không đưa nghiệp vụ vào lớp UI.

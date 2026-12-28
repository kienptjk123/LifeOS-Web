# BASE-03 · Tách file component LifeOS UI

**Đã duyệt** · Bản 1 · 2026-12-29

## LifeOS-Web · origin/main · bước 1

Từ a3913f5, chuyển src/components/lifeos/index.tsx thành index.ts chỉ export tên công khai. Giữ nguyên src/components/ui. Tạo các file tương ứng trong lifeos/ cho button.tsx, input.tsx, label.tsx, card.tsx, select.tsx và dialog.tsx. Mỗi file dùng component nền cùng tên và định nghĩa props, mặc định hoặc style riêng khi cần. Đặt các phần ghép của Select và Dialog trong cùng file với component chính, giữ hành vi Radix. FormField nằm trong form-field.tsx và dùng Label LifeOS.

Cập nhật ví dụ tại docs/architecture/lifeos-ui.md và form hồ sơ để minh họa import trực tiếp từ @/components/lifeos/button. Giữ tương thích import từ @/components/lifeos. Tránh phụ thuộc vòng bằng import tương đối giữa các file LifeOS. Không thay đổi thiết kế, dependency hoặc backend.

Chạy lint, typecheck, test và build. Kiểm tra hai kiểu import, ref, loading, lỗi form, bàn phím và focus. Khi đạt, commit phần refactor và tài liệu, push Web trước rồi xác minh SHA. Nếu phát sinh lỗi giao diện, revert commit refactor.

## Lịch sử và bàn giao

Người dùng duyệt bản 1 ngày 2026-12-29.
Đã tách 7 component, giữ mã nền shadcn và API import qua index.ts. Xem [quy ước](../architecture/lifeos-ui.md). npm run lint, npm run typecheck, npm test (3/3) và npm run build đạt. Test jsdom xác minh ref, lỗi trường, loading, hai kiểu import và Escape trả focus. Chưa thử thiết bị thật.

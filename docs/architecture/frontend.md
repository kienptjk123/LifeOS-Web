# LifeOS Web · Kiến trúc v0.1

Dùng Node 24, npm và các phiên bản khóa trong package-lock.json. Từ repo Web chạy `npm ci` rồi `npm run dev`. Mở http://localhost:3000. Form ở / là bản mẫu, dữ liệu giả chỉ tồn tại trong bộ nhớ. Tải lại trang sẽ xóa dữ liệu. Không cần biến môi trường hay database.

## Thêm feature

1. Đặt trang mỏng ở src/app, giữ layout phía server. Thêm mã nghiệp vụ trong src/features/<tên>. Xem [Profile](../../src/features/profile/profile.tsx).
2. Định nghĩa schema Zod và kiểu bằng z.infer trong model.ts. Dùng zodResolver cho React Hook Form, Controller cho Select. Kiểm tra lại đầu vào ở backend khi nối API.
3. Dùng QueryClient từ Providers. Key gồm tên tài nguyên, workspace, bộ lọc nếu có. Sau mutation cập nhật đúng key hoặc invalidate truy vấn. Khi đổi tài khoản cần xóa cache cũ. Ví dụ hiện dùng workspace demo cố định.
4. Dùng Zustand cho giao diện dùng chung như theme. Dùng Day.js trong src/lib/date.ts để chuyển UTC sang múi giờ IANA và import Lodash theo hàm. Xem [quy ước UI](lifeos-ui.md).
5. Đặt test cạnh feature. Chạy `npm run lint`, `npm run typecheck`, `npm test` và `npm run build` trước khi bàn giao. Dùng `npm start` để thử bản build.

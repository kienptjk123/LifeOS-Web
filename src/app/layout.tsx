import './globals.css';
import { Providers } from '@/providers/query';
export const metadata = { title: 'Hồ sơ cá nhân · LifeOS' };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

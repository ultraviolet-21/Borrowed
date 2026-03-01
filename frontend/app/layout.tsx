'use client';
import { usePathname } from 'next/navigation';
import Navbar from '../components/navbar';
import BottomNavWrapper from '../components/BottomNavWrapper';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <div style={{ position: 'sticky', top: 0, zIndex: 1100 }}>
          {pathname !== '/' && <Navbar />}
        </div>
        <div>
          {children}
        </div>
        <BottomNavWrapper />
      </body>
    </html>
  );
}
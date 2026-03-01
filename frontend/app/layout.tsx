'use client';
import { usePathname } from 'next/navigation';
import Navbar from '../components/navbar';
import BottomNavWrapper from '../components/BottomNavWrapper';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1100 }}>
          {pathname !== '/' && <Navbar />}
        </div>
        <div style={{ 
          paddingTop: pathname !== '/' ? '150px' : '0',
          paddingBottom: '80px',
          height: '100vh',
          boxSizing: 'border-box',
          overflowY: 'auto' }}>
          {children}
        </div>
        <BottomNavWrapper />
      </body>
    </html>
  );
}
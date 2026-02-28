'use client';
import { usePathname } from 'next/navigation';
import Navbar from '../components/navbar';
import BottomNavWrapper from '../components/BottomNavWrapper';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <html lang="en">
      <body>
        {pathname !== '/' && <Navbar />}
        {children}
        <BottomNavWrapper />
      </body>
    </html>
  );
}
'use client';

import Navbar from '../components/navbar';
import BottomNav from '../components/BottomNav';
import BottomNavWrapper from '../components/BottomNavWrapper';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <BottomNavWrapper />
        <BottomNav />
      </body>
    </html>
  );
}
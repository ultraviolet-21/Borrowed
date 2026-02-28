'use client';

import Navbar from '../components/Navbar';
import BottomNav from '../components/BottomNav';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <BottomNav />
      </body>
    </html>
  );
}
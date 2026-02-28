'use client';

import Navbar from '../components/Navbar';
import BottomNav from '../components/BottomNav';
import TagGroup from '../components/TagGroup';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <TagGroup />
        <BottomNav />
      </body>
    </html>
  );
}
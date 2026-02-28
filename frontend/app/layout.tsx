'use client';

import Navbar from '../components/navbar';
import BottomNav from '../components/BottomNav';
import BottomNavWrapper from '../components/BottomNavWrapper';
import TagGroup from '../components/TagGroup';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <BottomNavWrapper />
        <TagGroup />
        <BottomNav />
      </body>
    </html>
  );
}
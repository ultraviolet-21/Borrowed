import Navbar from '../components/Navbar';
import BottomNav from '../components/BottomNav';
import BottomNavWrapper from '../components/BottomNavWrapper';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <BottomNavWrapper />
      </body>
    </html>
  );
}
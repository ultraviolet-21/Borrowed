"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tabs, Tab } from "@mui/material";
import { Roboto } from 'next/font/google';
const roboto = Roboto({ subsets: ['latin'], weight: ['400', '500', '700'] });

export default function PageTabs() {
  const pathname = usePathname();
  const navItems = [
    { label: "Home", path: "/home" },
    { label: "Borrow", path: "/borrow" },
    { label: "Sell", path: "/sell" },
    { label: "Messages", path: "/messages" },
    { label: "Profile", path: "/profile" },
  ];

  const activeTab =
    navItems.find((item) =>
      item.path === '/' ? pathname === '/' : pathname.startsWith(item.path)
    )?.path || false;

  return (
    <Tabs
  value={activeTab}
  textColor="primary"
  indicatorColor="primary"
  sx={{
    height: 90,
    '& .MuiTabs-flexContainer': {
      height: 90,
    },
    '& .MuiTabs-indicator': {
      height: '2px',
      borderRadius: '2px',
      transform: 'scaleX(0.5)',
      transformOrigin: 'center',
      bottom: 0,           // pins indicator to very bottom of navbar
      transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
    },
  }}
>
      {navItems.map((item) => (
        <Tab
          key={item.path}
          label={item.label}
          value={item.path}
          component={Link}
          href={item.path}
          disableRipple
          sx={{
            fontFamily: roboto.style.fontFamily,
            fontSize: 16,
            textTransform: 'none',
            minWidth: 'unset',
            padding: '1px 16px',
            '&:hover': { backgroundColor: 'transparent', color: 'inherit' },
            '&:focus': { backgroundColor: 'transparent' },
          }}
        />
      ))}
    </Tabs>
  );
}
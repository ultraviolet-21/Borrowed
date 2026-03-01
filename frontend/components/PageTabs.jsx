"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tabs, Tab } from "@mui/material";

export default function PageTabs() {
  const pathname = usePathname();

  const navItems = [
    { label: "Home", path: "/home" },
    { label: "Feed", path: "/feed" },
    { label: "Sell", path: "/sell" },
    { label: "Messages", path: "/messages" },
    { label: "Profile", path: "/profile" },
  ];

  // Find which tab should be active
  const activeTab =
  navItems.find((item) =>
    item.path === '/' ? pathname === '/' : pathname.startsWith(item.path)
  )?.path || false;

  return (
    <Tabs
      value={activeTab}
      indicatorColor="primary"
      textColor="primary"
    >
      {navItems.map((item) => (
        <Tab
          key={item.path}
          label={item.label}
          value={item.path}
          component={Link}
          href={item.path}
        />
      ))}
    </Tabs>
  );
}
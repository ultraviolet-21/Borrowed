'use client';

import { useState } from 'react';
import Paper from '@mui/material/Paper';
import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';

import FilterListIcon from '@mui/icons-material/FilterList';
import SortIcon from '@mui/icons-material/Sort';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';

export default function BottomNav() {
  const [value, setValue] = useState('search');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavChange = (event, newValue) => {
    if (newValue === 'notifications') {
      setDrawerOpen(true);
      return; // prevent selecting it if you don’t want highlight
    }

    setValue(newValue);
  };

  return (
    <>
      <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0 }} elevation={3}>
        <BottomNavigation value={value} onChange={handleNavChange}>
          <BottomNavigationAction label="Filter" value="filter" icon={<FilterListIcon />} />
          <BottomNavigationAction label="Sort By" value="sort" icon={<SortIcon />} />
          <BottomNavigationAction label="Post" value="post" icon={<AddCircleIcon />} />
          <BottomNavigationAction label="Search" value="search" icon={<SearchIcon />} />
          <BottomNavigationAction label="Notifications" value="notifications" icon={<NotificationsIcon />} />
        </BottomNavigation>
      </Paper>

      <Drawer
        anchor="right"  // change to "bottom" if you prefer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 300, p: 2 }}>
          <Typography variant="h6">Notifications</Typography>
          <Typography variant="body2">Your notifications go here.</Typography>
        </Box>
      </Drawer>
    </>
  );
}
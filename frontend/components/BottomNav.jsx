'use client';
import { useState } from 'react';
import Paper from '@mui/material/Paper';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import FilterListIcon from '@mui/icons-material/FilterList';
import SortIcon from '@mui/icons-material/Sort';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import NotificationDrawer from '../components/NotificationDrawer';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Fab from '@mui/material/Fab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

export default function BottomNav() {
  const [value, setValue] = useState('search');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sortAnchor, setSortAnchor] = useState(null);
  const [postOpen, setPostOpen] = useState(false);

  const handleNavChange = (event, newValue) => {
    if (newValue === 'notifications') {
      setDrawerOpen(true);
    }
    if (newValue === 'sort') {
      setSortAnchor(event.currentTarget);
    }
    if (newValue === 'post') {
      setPostOpen(prev => !prev);
    }
    setValue(newValue);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
    setValue('');
  };

  const handleSortClose = () => {
    setSortAnchor(null);
    setValue('');
  };

  const postOptions = ['Borrow', 'Sell', 'Feed'];

  return (
    <>
      {/* Post popup buttons */}
      {postOpen && (
        <Box sx={{ position: 'fixed', bottom: 100, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 2, zIndex: 1200 }}>
          {postOptions.map((option) => (
            <Fab
              key={option}
              size="medium"
              variant="extended"
              sx={{ bgcolor: '#AEE4E8', '&:hover': { bgcolor: '#7DCDD3' }, px: 2 }}
              onClick={() => setPostOpen(false)}
            >
              <Typography variant="caption" fontWeight="bold">{option}</Typography>
            </Fab>
          ))}
        </Box>
      )}

      <Paper
        sx={{
          position: 'fixed',
          bottom: 24,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'calc(100% - 32px)',
          maxWidth: 480,
          borderRadius: '999px',
          bgcolor: '#AEE4E8',
          overflow: 'hidden',
          boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
        }}
        elevation={3}
      >
        <BottomNavigation
          value={value}
          onChange={handleNavChange}
          sx={{
            bgcolor: '#AEE4E8',
            borderRadius: '999px',
            height: 64,
          }}
        >
          <BottomNavigationAction label="Filter" value="filter" icon={<FilterListIcon />} />
          <BottomNavigationAction label="Sort By" value="sort" icon={<SortIcon />} />
          <BottomNavigationAction label="Post" value="post" icon={<AddCircleIcon />} />
          <BottomNavigationAction label="Search" value="search" icon={<SearchIcon />} />
          <BottomNavigationAction label="Notifications" value="notifications" icon={<NotificationsIcon />} />
        </BottomNavigation>
        <NotificationDrawer open={drawerOpen} onClose={handleDrawerClose} />
      </Paper>

      <Menu
        anchorEl={sortAnchor}
        open={Boolean(sortAnchor)}
        onClose={handleSortClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        transformOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <MenuItem onClick={handleSortClose}>Date (most recent)</MenuItem>
        <MenuItem onClick={handleSortClose}>Category</MenuItem>
        <MenuItem onClick={handleSortClose}>User</MenuItem>
      </Menu>
    </>
  );
}
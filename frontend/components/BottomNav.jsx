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
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';

export default function BottomNav() {
  const [value, setValue] = useState('search');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sortAnchor, setSortAnchor] = useState(null);
  const [postOpen, setPostOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleNavChange = (event, newValue) => {
    if (newValue === 'notifications') {
      setDrawerOpen(true);
    }
    if (newValue === 'sort') {
      setSortAnchor(event.currentTarget);
    }
    if (newValue === 'post') {
      setPostOpen(prev => !prev);
      setSearchOpen(false);
    }
    if (newValue === 'search') {
      setSearchOpen(prev => !prev);
      setPostOpen(false);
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

      {/* Floating search bar */}
      {searchOpen && (
        <Box sx={{
          position: 'fixed',
          bottom: 100,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'calc(100% - 64px)',
          maxWidth: 440,
          zIndex: 1200,
        }}>
          <Paper elevation={4} sx={{ borderRadius: '999px', px: 2, py: 0.5 }}>
            <TextField
              fullWidth
              autoFocus
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              variant="standard"
              InputProps={{
                disableUnderline: true,
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />
          </Paper>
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
            bgcolor: '#ffffff',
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
        <MenuItem onClick={handleSortClose}>Date (newest)</MenuItem>
        <MenuItem onClick={handleSortClose}>Date (oldest)</MenuItem>
        <MenuItem onClick={handleSortClose}>User</MenuItem>
      </Menu>
    </>
  );
}
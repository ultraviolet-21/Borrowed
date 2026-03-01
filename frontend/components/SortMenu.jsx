'use client';
import { useState } from 'react';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import SortIcon from '@mui/icons-material/Sort';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Check from '@mui/icons-material/Check';

const sortLabels = {
  newest: 'Date (newest)',
  oldest: 'Date (oldest)',
  category: 'Category',
  user: 'User',
};

export default function SortMenu({ value, onChange }) {
  const [anchor, setAnchor] = useState(null);

  const handleOpen = (e) => setAnchor(e.currentTarget);
  const handleClose = () => setAnchor(null);
  const handleSelect = (option) => {
    onChange(option);
    handleClose();
  };

  return (
    <>
      <Box
        onClick={handleOpen}
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 0.5,
          cursor: 'pointer',
          color: 'text.secondary',
          '&:hover': { color: 'text.primary' },
        }}
      >
        <SortIcon fontSize="small" />
        <Typography variant="body2">{sortLabels[value]}</Typography>
      </Box>
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
      >
        {Object.keys(sortLabels).map((option) => (
          <MenuItem
            key={option}
            onClick={() => handleSelect(option)}
            sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, minWidth: 180 }}
          >
            {sortLabels[option]}
            {value === option && <Check fontSize="small" color="primary" />}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
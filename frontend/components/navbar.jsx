'use client';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Link from 'next/link';
import Image from 'next/image';


export default function Navbar() {
  return (
    <AppBar position="static" color="default" elevation={1}>
      <Toolbar>
        
      <Box sx={{ p: 2 }}> {/* 16px padding on all sides */}
      <Image
        src="/logo.png"
        alt="Example image"
        width={90}
        height={90}
      />
      </Box>

        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
          Borrowed
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button component={Link} href="/feed" color="inherit">Feed</Button>
          <Button component={Link} href="/sell" color="inherit">Sell</Button>
          <Button component={Link} href="/messages" color="inherit">Messages</Button>
          <Button component={Link} href="/profile" color="inherit">Profile</Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
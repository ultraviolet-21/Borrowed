'use client';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Image from 'next/image';
import PageTabs from './PageTabs';
import { Inria_Serif } from 'next/font/google';

const inriaSerif = Inria_Serif({ subsets: ['latin'], weight: ['400', '700'] });

export default function Navbar() {
  return (
    <AppBar
      position="relative"
      elevation={0}
      sx={{
        bgcolor: 'rgba(174, 228, 232, 0.7)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
    >
      <Toolbar sx={{ minHeight: '90px !important', height: 90, px: 1 }}>
        <Box component="a" href="/home" sx={{ p: 1, display: 'flex', alignItems: 'center' }}>
          <Image src="/logo.png" alt="Logo" width={50} height={50} />
        </Box>
        <Box
          component="a"
          href="/home"
          sx={{
            textDecoration: 'none',
            color: 'black',
            '&:hover': { cursor: 'pointer' },
          }}
        >
          <Typography
            variant="h6"
            sx={{ fontFamily: inriaSerif.style.fontFamily, fontSize: 24, fontWeight: 'bold' }}
          >
            Borrowed
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', width: '100%', justifyContent: 'flex-end' }}>
          <PageTabs />
        </Box>
      </Toolbar>
    </AppBar>
  );
}
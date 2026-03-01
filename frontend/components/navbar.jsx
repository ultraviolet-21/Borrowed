'use client';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Link from 'next/link';
import Image from 'next/image';
import PageTabs from './PageTabs';
import { Inria_Serif } from 'next/font/google';

const inriaSerif = Inria_Serif({ subsets: ['latin'], weight: ['400', '700'] });

export default function Navbar() {
  return (
    <AppBar position="static" elevation={0} sx={{ bgcolor: '#AEE4E8', opacity: '95%', backdropFilter: 'blur(50px)',
      WebkitBackdropFilter: 'blur(50px)', // Safari support
      borderBottom: 'none',}}>
      <Toolbar>
        
      <Box 
      component="a"
      href="/home"
      sx={{ p: 2 }}>
      <Image
        src="/logo.png"
        alt="Example image"
        width={90}
        height={90}
      />
      </Box>

      <Box
      component="a" // Render the Box as an anchor tag
      href= "/home"// Specify the destination URL
      rel="noopener noreferrer" // Recommended for security when using target="_blank"
      underline="none"
      sx={{
        display: 'block', // Ensures the box takes up a block of space
       
        textDecoration: 'none',
        color: 'black',
        border: '0px dashed grey',
        '&:hover': {
          cursor: 'pointer', // Changes the cursor to a pointer
        },
      }}
    >
      <Typography variant="h6" sx={{ flexGrow: 1, fontFamily: inriaSerif.style.fontFamily, fontSize: 32, fontWeight: 'bold' }}>
          Borrowed
        </Typography>
      
    </Box>

        
        <Box sx={{ display: 'flex', width: '100%',  gap: 1,  justifyContent: 'flex-end'}}>
          
          <PageTabs />
          
        </Box>
      </Toolbar>
    </AppBar>
  );
}
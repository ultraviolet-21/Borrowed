'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import GoogleIcon from '@mui/icons-material/Google';
import Link from 'next/link';
import Image from 'next/image';
import { Cormorant_Garamond } from 'next/font/google';
import { useRouter } from 'next/navigation';
import { Inria_Serif, Inter } from 'next/font/google';

const inriaSerif = Inria_Serif({ subsets: ['latin'], weight: ['400', '700'] });
const inter = Inter({ subsets: ['latin']});


const cormorantGaramond = Cormorant_Garamond({ subsets: ['latin'], weight: '600' });

export default function LoginPage() {
  const router = useRouter();

  return (
    <Box sx={{
      backgroundColor: '#ffffff'
    }}>
    <Box sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      gap: 2,
      px: 3,
      maxWidth: 400,
      mx: 'auto',
    }}>
      <Image src="/borrowed_logo.png" alt="Borrowed logo" width={150} height={150} />
      <Typography sx={{ fontFamily: inriaSerif.style.fontFamily, fontSize: 48, fontWeight: 'bold' }}>
        Borrowed
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontFamily: inriaSerif.style.fontFamily, fontSize: 24, fontWeight: 'regular', textAlign: 'center' }}>
        Borrow and share with your community
      </Typography>
      <TextField fullWidth label="Email or Username" variant="outlined" size="small" />
      <TextField fullWidth label="Password" type="password" variant="outlined" size="small" />
      <Button
        fullWidth
        variant="contained"
        size="large"
        sx={{ borderRadius: 2 }}
        onClick={() => router.push('/home')}
      >
        Log In
      </Button>
      <Divider sx={{ width: '100%', fontFamily: inter.style.fontFamily }}>or</Divider>
      <Button fullWidth variant="outlined" size="large" sx={{ borderRadius: 2 }}>
        Create New Account
      </Button>
      
    </Box>
    </Box>
  );
}
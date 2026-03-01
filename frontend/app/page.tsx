'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Link from 'next/link';
import Image from 'next/image';
import { Cormorant_Garamond, Inria_Serif, Inter } from 'next/font/google';
import { useRouter } from 'next/navigation';

const inriaSerif = Inria_Serif({ subsets: ['latin'], weight: ['400', '700'] });
const inter = Inter({ subsets: ['latin'] });
const cormorantGaramond = Cormorant_Garamond({ subsets: ['latin'], weight: '600' });

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      router.push('/feed');
    }, 3000);
  };

  if (loading) {
    return (
      <Box sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        gap: 3,
        bgcolor: 'white',
      }}>
        <style>{`
          @keyframes pulse {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.15); opacity: 0.7; }
            100% { transform: scale(1); opacity: 1; }
          }
          .pulse {
            animation: pulse 0.8 ease-in-out infinite;
          }
        `}</style>
        <div className="pulse">
          <Image src="/borrowed login page.png" alt="loading" width={120} height={120} />
        </div>
        <Typography sx={{ fontFamily: inriaSerif.style.fontFamily, fontSize: 22, color: '#7DCDD3' }}>
          Loading...
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ position: 'relative', height: '100vh' }}>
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
        <Image src="/borrowed login page.png" alt="Borrowed logo" width={150} height={150} />
        <Typography variant="h4" fontWeight="bold" sx={{ mb: 2, fontFamily: inriaSerif.style.fontFamily, fontSize: 48, fontWeight: 600 }}>
          Borrowed
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 2, fontFamily: inriaSerif.style.fontFamily, fontSize: 20, fontWeight: 400 }}>
          Borrow and share with your community
        </Typography>
        <TextField fullWidth label="Email or Username" variant="outlined" size="small" />
        <TextField fullWidth label="Password" type="password" variant="outlined" size="small" />
        <Button fullWidth variant="contained" size="large" sx={{ borderRadius: 2 }} onClick={handleLogin}>
          Log In
        </Button>
        <Divider sx={{ width: '100%', fontFamily: inter.style.fontFamily }}>or</Divider>
        <Button fullWidth variant="outlined" size="large" sx={{ borderRadius: 2 }}>
          Create New Account
        </Button>
      </Box>
      <Box sx={{ position: 'fixed', bottom: 0, left: 40 }}>
        <Image src="/logoideas.png" alt="decoration" width={250} height={250} />
      </Box>
    </Box>
  );
}
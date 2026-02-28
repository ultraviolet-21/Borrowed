'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import GoogleIcon from '@mui/icons-material/Google';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Inria_Serif } from 'next/font/google';

const inriaSerif = Inria_Serif({ subsets: ['latin'], weight: ['400', '700'] });

export default function LoginPage() {
  const router = useRouter();

  return (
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
      <Typography sx={{ fontFamily: inriaSerif.style.fontFamily, fontSize: 32, fontWeight: 'regular' }}>
        Borrowed
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontFamily: inriaSerif.style.fontFamily, fontSize: 32, fontWeight: 'regular' }}>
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
      <Divider sx={{ width: '100%' }}>or</Divider>
      <Button fullWidth variant="outlined" size="large" startIcon={<GoogleIcon />} sx={{ borderRadius: 2 }}>
        Continue with Google
      </Button>
      <Typography variant="body2" color="text.secondary">
        Don't have an account?{' '}
        <Link href="/signup" style={{ color: 'inherit', fontWeight: 'bold' }}>
          Sign up
        </Link>
      </Typography>
    </Box>
  );
}
'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Alert from '@mui/material/Alert';
import Image from 'next/image';
import { Inria_Serif, Inter } from 'next/font/google';
import { useRouter } from 'next/navigation';

const inriaSerif = Inria_Serif({ subsets: ['latin'], weight: ['400', '700'] });
const inter = Inter({ subsets: ['latin'] });

const API_BASE = 'http://localhost:5000';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        router.push('/home');
      } else {
        setError(data.error || 'Login failed. Please try again.');
        setLoading(false);
      }
    } catch {
      setError('Could not reach the server. Is the backend running?');
      setLoading(false);
    }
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
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
          }
          .bounce {
            animation: bounce 0.8s ease-in-out infinite;
          }
        `}</style>
        <div className="bounce">
          <Image src="/logoideas.png" alt="loading" width={200} height={200} />
        </div>
        <Typography sx={{ fontFamily: inriaSerif.style.fontFamily, fontSize: 22, color: '#7DCDD3' }}>
          Loading...
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ position: 'relative', height: '100vh' }}>

      {/* Butterfly top right */}
      <Box sx={{ position: 'fixed', top: 40, right: 60, pointerEvents: 'none', zIndex: 10 }}>
        <Image src="/butterfly.gif" alt="butterfly" width={120} height={120} unoptimized />
      </Box>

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
        <Image src="/borrowed login page.png" alt="Borrowed logo" width={1920} height={1080} style={{ width: '50%', height: 'auto' }} />
        <Typography variant="h4" fontWeight="bold" sx={{ mb: 2, fontFamily: inriaSerif.style.fontFamily, fontSize: 48, fontWeight: 600 }}>
          Borrowed
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 2, fontFamily: inriaSerif.style.fontFamily, fontSize: 20, fontWeight: 400 }}>
          Borrow and share with your community
        </Typography>
        {error && <Alert severity="error" sx={{ width: '100%' }}>{error}</Alert>}
        <TextField
          fullWidth
          label="Email"
          variant="outlined"
          size="small"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          fullWidth
          label="Password"
          type="password"
          variant="outlined"
          size="small"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') handleLogin(); }}
        />
        <Button fullWidth variant="contained" size="large" sx={{ borderRadius: 2 }} onClick={handleLogin}>
          Log In
        </Button>
        <Divider sx={{ width: '100%', fontFamily: inter.style.fontFamily }}>or</Divider>
        <Button fullWidth variant="outlined" size="large" sx={{ borderRadius: 2 }} onClick={() => router.push('/signUp')}>
          Create New Account
        </Button>
      </Box>

      {/* Bottom left illustration */}
      <Box sx={{ position: 'fixed', bottom: 0, left: 40 }}>
        <Image src="/logoideas.png" alt="decoration" width={250} height={250} />
      </Box>
    </Box>
  );
}

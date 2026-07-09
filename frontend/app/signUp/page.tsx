'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import Image from 'next/image';
import { Inria_Serif } from 'next/font/google';
import { useRouter } from 'next/navigation';

const inriaSerif = Inria_Serif({ subsets: ['latin'], weight: ['400', '700'] });

const API_BASE = 'http://localhost:5000';

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSignUp = async () => {
    setError('');
    if (!name || !email || !password) {
      setError('All fields are required.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        router.push('/home');
      } else {
        setError(data.error || 'Account creation failed. Please try again.');
        setSubmitting(false);
      }
    } catch {
      setError('Could not reach the server. Is the backend running?');
      setSubmitting(false);
    }
  };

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
        <Typography variant="h4" fontWeight="bold" sx={{ mb: 1, fontFamily: inriaSerif.style.fontFamily, fontSize: 48, fontWeight: 600 }}>
          Borrowed
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 1, fontFamily: inriaSerif.style.fontFamily, fontSize: 20, fontWeight: 400 }}>
          Create your account
        </Typography>
        {error && <Alert severity="error" sx={{ width: '100%' }}>{error}</Alert>}
        <TextField
          fullWidth
          label="Name"
          variant="outlined"
          size="small"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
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
          onKeyDown={(e) => { if (e.key === 'Enter') handleSignUp(); }}
        />
        <Button
          fullWidth
          variant="contained"
          size="large"
          sx={{ borderRadius: 2 }}
          onClick={handleSignUp}
          disabled={submitting}
        >
          {submitting ? 'Creating account...' : 'Create Account'}
        </Button>
        <Button fullWidth variant="text" onClick={() => router.push('/')}>
          Already have an account? Log in
        </Button>
      </Box>

      {/* Bottom left illustration */}
      <Box sx={{ position: 'fixed', bottom: 0, left: 40 }}>
        <Image src="/logoideas.png" alt="decoration" width={250} height={250} />
      </Box>
    </Box>
  );
}

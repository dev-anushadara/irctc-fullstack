import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Box, Container, Paper, Typography, TextField, Button, Alert,
  InputAdornment, IconButton, Divider, Fade,
} from '@mui/material';
import { Email, Lock, Visibility, VisibilityOff, Train } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      const result = await login(email, password);
      if (result.success) {
        navigate('/');
      } else {
        setError(result.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: 'calc(100vh - 120px)',
        display: 'flex', alignItems: 'center',
        background: 'linear-gradient(135deg, #e8eaf6 0%, #c5cae9 100%)',
        py: 4,
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', borderRadius: 1, overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', flexDirection: { xs: 'column', md: 'row' } }}>
          {/* Left - Illustration */}
          <Box
            sx={{
              flex: 1, display: { xs: 'none', md: 'flex' },
              background: 'linear-gradient(135deg, #08246c 0%, #1a3a7a 50%, #2f54eb 100%)',
              flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              p: 6, color: 'white', position: 'relative', overflow: 'hidden',
            }}
          >
            <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.1 }}>
              {[...Array(6)].map((_, i) => (
                <Box key={i} sx={{
                  position: 'absolute', width: 200, height: 200, borderRadius: '50%',
                  border: '1px solid rgba(255,255,255,0.5)',
                  top: `${i * 20}%`, left: `${i * 15}%`,
                }} />
              ))}
            </Box>
            <Train sx={{ fontSize: 80, mb: 3, opacity: 0.9 }} />
            <Typography variant="h3" fontWeight={800} gutterBottom>Welcome Back!</Typography>
            <Typography variant="body1" sx={{ opacity: 0.8, textAlign: 'center', maxWidth: 400 }}>
              Login to access your bookings, check PNR status, and manage your travel plans with IRCTC.
            </Typography>
          </Box>

          {/* Right - Form */}
          <Paper elevation={0} sx={{ flex: 1, p: { xs: 3, md: 5 }, borderRadius: 0 }}>
            <Fade in timeout={600}>
              <Box>
                <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', mb: 3, justifyContent: 'center' }}>
                  <Train sx={{ color: '#08246c', fontSize: 32, mr: 1 }} />
                  <Typography variant="h5" fontWeight={800} sx={{ color: '#08246c' }}>IRCTC</Typography>
                </Box>
                <Typography variant="h4" fontWeight={700} gutterBottom sx={{ color: '#08246c' }}>Sign In</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
                  Enter your credentials to access your account
                </Typography>
                {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 1 }}>{error}</Alert>}
                <Alert
                  severity="info"
                  sx={{ mb: 3, borderRadius: 2, backgroundColor: '#e8eaf6', border: '1px solid #c5cae9', color: '#08246c' }}
                  action={
                    <Button
                      size="small"
                      variant="contained"
                      onClick={() => { setEmail('demo@irctc.co.in'); setPassword('irctc123'); }}
                      sx={{ backgroundColor: '#08246c', fontSize: '0.75rem', '&:hover': { backgroundColor: '#1a3a7a' } }}
                    >
                      Fill Demo
                    </Button>
                  }
                >
                  <Typography variant="caption" fontWeight={700} display="block">Demo Recruiter Account:</Typography>
                  <Typography variant="caption">Email: <b>demo@irctc.co.in</b> | Pass: <b>irctc123</b></Typography>
                </Alert>
                <Box component="form" onSubmit={handleSubmit}>
                  <TextField
                    label="Email Address" type="email" fullWidth value={email}
                    onChange={(e) => setEmail(e.target.value)} sx={{ mb: 2.5 }}
                    slotProps={{
                      input: { startAdornment: <InputAdornment position="start"><Email color="action" /></InputAdornment> },
                    }}
                  />
                  <TextField
                    label="Password" type={showPassword ? 'text' : 'password'} fullWidth
                    value={password} onChange={(e) => setPassword(e.target.value)} sx={{ mb: 3 }}
                    slotProps={{
                      input: {
                        startAdornment: <InputAdornment position="start"><Lock color="action" /></InputAdornment>,
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                              {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                  <Button type="submit" variant="contained" fullWidth size="large" disabled={loading}
                    sx={{ height: 48, fontSize: '1rem', mb: 2, backgroundColor: '#fb7e15', '&:hover': { backgroundColor: '#e06d05' } }}>
                    {loading ? 'Signing in...' : 'Sign In'}
                  </Button>
                  <Divider sx={{ my: 3 }}><Typography variant="caption" color="text.secondary">or</Typography></Divider>
                  <Typography variant="body2" textAlign="center" color="text.secondary">
                    Don't have an account?{' '}
                    <Box component={Link} to="/register"
                      sx={{ color: '#08246c', fontWeight: 600, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                      Register here
                    </Box>
                  </Typography>
                </Box>
              </Box>
            </Fade>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
};

export default Login;

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Box, Container, Paper, Typography, TextField, Button, Alert,
  InputAdornment, IconButton, Divider, Fade,
} from '@mui/material';
import { Email, Lock, Visibility, VisibilityOff, Train, Person, Phone } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      setError('Please fill in all required fields');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      const result = await register({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });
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
              background: 'linear-gradient(135deg, #1a3a7a 0%, #08246c 50%, #2f54eb 100%)',
              flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              p: 6, color: 'white', position: 'relative', overflow: 'hidden',
            }}
          >
            <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.1 }}>
              {[...Array(6)].map((_, i) => (
                <Box key={i} sx={{
                  position: 'absolute', width: 200, height: 200, borderRadius: '50%',
                  border: '1px solid rgba(255,255,255,0.5)',
                  top: `${i * 18}%`, right: `${i * 12}%`,
                }} />
              ))}
            </Box>
            <Train sx={{ fontSize: 80, mb: 3, opacity: 0.9 }} />
            <Typography variant="h3" fontWeight={800} gutterBottom>Join IRCTC!</Typography>
            <Typography variant="body1" sx={{ opacity: 0.8, textAlign: 'center', maxWidth: 400 }}>
              Create your account to start booking train tickets, check live status, and enjoy seamless travel planning.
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
                <Typography variant="h4" fontWeight={700} gutterBottom sx={{ color: '#08246c' }}>Create Account</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Fill in your details to get started
                </Typography>
                {error && <Alert severity="error" sx={{ mb: 2, borderRadius: 1 }}>{error}</Alert>}
                <Box component="form" onSubmit={handleSubmit}>
                  <TextField
                    label="Full Name" fullWidth value={form.name}
                    onChange={handleChange('name')} sx={{ mb: 2 }}
                    slotProps={{ input: { startAdornment: <InputAdornment position="start"><Person color="action" /></InputAdornment> } }}
                  />
                  <TextField
                    label="Email Address" type="email" fullWidth value={form.email}
                    onChange={handleChange('email')} sx={{ mb: 2 }}
                    slotProps={{ input: { startAdornment: <InputAdornment position="start"><Email color="action" /></InputAdornment> } }}
                  />
                  <TextField
                    label="Phone Number (Optional)" type="tel" fullWidth value={form.phone}
                    onChange={handleChange('phone')} sx={{ mb: 2 }}
                    slotProps={{ input: { startAdornment: <InputAdornment position="start"><Phone color="action" /></InputAdornment> } }}
                  />
                  <TextField
                    label="Password" type={showPassword ? 'text' : 'password'} fullWidth
                    value={form.password} onChange={handleChange('password')} sx={{ mb: 2 }}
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
                  <TextField
                    label="Confirm Password" type="password" fullWidth
                    value={form.confirmPassword} onChange={handleChange('confirmPassword')} sx={{ mb: 3 }}
                    slotProps={{ input: { startAdornment: <InputAdornment position="start"><Lock color="action" /></InputAdornment> } }}
                  />
                  <Button type="submit" variant="contained" fullWidth size="large" disabled={loading}
                    sx={{ height: 48, fontSize: '1rem', mb: 2, backgroundColor: '#fb7e15', '&:hover': { backgroundColor: '#e06d05' } }}>
                    {loading ? 'Creating Account...' : 'Create Account'}
                  </Button>
                  <Divider sx={{ my: 2 }}><Typography variant="caption" color="text.secondary">or</Typography></Divider>
                  <Typography variant="body2" textAlign="center" color="text.secondary">
                    Already have an account?{' '}
                    <Box component={Link} to="/login"
                      sx={{ color: '#08246c', fontWeight: 600, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                      Sign in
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

export default Register;

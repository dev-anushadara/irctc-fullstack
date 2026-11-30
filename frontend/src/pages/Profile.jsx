import { useState } from 'react';
import {
  Box, Container, Typography, Paper, TextField, Button, Grid, Avatar,
  Divider, Card, CardContent, Chip, Alert,
} from '@mui/material';
import { Person, Email, Phone, Edit, Save, Cancel } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSave = async () => {
    await updateProfile(form);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <Box sx={{ background: '#f5f6fa', minHeight: 'calc(100vh - 70px)', py: 4 }}>
      <Container maxWidth="md">
        <Typography variant="h4" fontWeight={800} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Person color="primary" /> My Profile
        </Typography>

        {saved && <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>Profile updated successfully!</Alert>}

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Paper sx={{ p: 4, textAlign: 'center' }}>
              <Avatar
                sx={{
                  width: 100, height: 100, mx: 'auto', mb: 2, fontSize: '2.5rem',
                  background: 'linear-gradient(135deg, #08246c, #fb7e15)',
                  fontWeight: 700,
                }}
              >
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </Avatar>
              <Typography variant="h6" fontWeight={700}>{user?.name}</Typography>
              <Typography variant="body2" color="text.secondary">{user?.email}</Typography>
              <Chip label="Verified" color="success" size="small" sx={{ mt: 1 }} />
              <Divider sx={{ my: 2 }} />
              <Typography variant="caption" color="text.secondary">
                Member since {new Date(user?.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
              </Typography>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, md: 8 }}>
            <Paper sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" fontWeight={700}>Personal Information</Typography>
                {!editing ? (
                  <Button startIcon={<Edit />} variant="outlined" size="small" onClick={() => setEditing(true)}>
                    Edit
                  </Button>
                ) : (
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button startIcon={<Cancel />} variant="outlined" size="small" onClick={() => setEditing(false)}>
                      Cancel
                    </Button>
                    <Button startIcon={<Save />} variant="contained" size="small" onClick={handleSave}>
                      Save
                    </Button>
                  </Box>
                )}
              </Box>

              <Grid container spacing={2}>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    label="Full Name" fullWidth value={form.name}
                    onChange={handleChange('name')} disabled={!editing}
                    InputProps={{ startAdornment: <Box sx={{ mr: 1 }}><Person color="action" /></Box> }}
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    label="Email Address" fullWidth value={form.email}
                    onChange={handleChange('email')} disabled={!editing}
                    InputProps={{ startAdornment: <Box sx={{ mr: 1 }}><Email color="action" /></Box> }}
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    label="Phone Number" fullWidth value={form.phone}
                    onChange={handleChange('phone')} disabled={!editing}
                    InputProps={{ startAdornment: <Box sx={{ mr: 1 }}><Phone color="action" /></Box> }}
                  />
                </Grid>
              </Grid>
            </Paper>

            <Paper sx={{ p: 4, mt: 3 }}>
              <Typography variant="h6" fontWeight={700} gutterBottom>Travel Preferences</Typography>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Card variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="body2" color="text.secondary">Preferred Class</Typography>
                    <Typography variant="h6" fontWeight={700}>3A - Third AC</Typography>
                  </Card>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Card variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="body2" color="text.secondary">Preferred Berth</Typography>
                    <Typography variant="h6" fontWeight={700}>Lower Berth</Typography>
                  </Card>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Profile;

import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar, Toolbar, Typography, Button, IconButton, Box, Menu, MenuItem,
  Avatar, Divider, ListItemIcon, Container, useMediaQuery, Drawer,
  List, ListItem, ListItemButton, ListItemText, Chip,
} from '@mui/material';
import {
  Train as TrainIcon, Menu as MenuIcon, Person, Logout,
  ConfirmationNumber, History, Flight, Hotel, Restaurant,
  AccountCircle, CardTravel, Loyalty, Campaign,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useMediaQuery('(max-width:768px)');
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleProfileClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  const handleLogout = () => { logout(); handleClose(); navigate('/'); };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Top Utility Bar */}
      <Box
        sx={{
          background: 'linear-gradient(90deg, #e8eaf6 0%, #c5cae9 100%)',
          borderBottom: '1px solid #b0bec5',
          py: 0.5,
          px: 2,
        }}
      >
        <Container maxWidth="xl" sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 2 }}>
          {user ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="caption" sx={{ color: '#333', fontWeight: 500 }}>
                Welcome, {user.name?.split(' ')[0]}
              </Typography>
              <Typography variant="caption" sx={{ color: '#08246c', cursor: 'pointer', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}
                onClick={() => navigate('/my-bookings')}>
                My Bookings
              </Typography>
              <Typography variant="caption" sx={{ color: '#08246c', cursor: 'pointer', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}
                onClick={() => navigate('/profile')}>
                My Profile
              </Typography>
              <Typography variant="caption" sx={{ color: '#e74c3c', cursor: 'pointer', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}
                onClick={handleLogout}>
                Logout
              </Typography>
            </Box>
          ) : (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography variant="caption"
                component={Link} to="/login"
                sx={{ color: '#08246c', fontWeight: 600, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                LOGIN
              </Typography>
              <Typography variant="caption"
                component={Link} to="/register"
                sx={{ color: '#08246c', fontWeight: 600, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                REGISTER
              </Typography>
              <Typography variant="caption" sx={{ color: '#555', cursor: 'pointer' }}>Contact Us</Typography>
              <Typography variant="caption" sx={{ color: '#555', cursor: 'pointer' }}>Alerts</Typography>
            </Box>
          )}
        </Container>
      </Box>

      {/* Main Header */}
      <AppBar
        position="sticky"
        sx={{
          background: '#fff',
          boxShadow: '0 2px 4px rgba(0,0,0,0.08)',
          borderBottom: '3px solid #08246c',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ minHeight: { xs: 56, md: 64 }, justifyContent: 'space-between' }}>
            {isMobile && (
              <IconButton onClick={() => setMobileOpen(true)} sx={{ mr: 1, color: '#08246c' }}>
                <MenuIcon />
              </IconButton>
            )}

            {/* Left Logo - Indian Railways */}
            <Box
              component={Link}
              to="/"
              sx={{
                display: 'flex', alignItems: 'center', textDecoration: 'none', gap: 1.5,
              }}
            >
              <Box sx={{
                width: 48, height: 48, borderRadius: '50%', border: '2px solid #08246c',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: '#fff',
              }}>
                <TrainIcon sx={{ fontSize: 24, color: '#08246c' }} />
              </Box>
              <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                <Typography variant="caption" sx={{ color: '#333', fontWeight: 500, display: 'block', lineHeight: 1, fontSize: '0.65rem' }}>
                  भारतीय रेल
                </Typography>
                <Typography variant="caption" sx={{ color: '#08246c', fontWeight: 700, display: 'block', lineHeight: 1.2, fontSize: '0.7rem' }}>
                  INDIAN RAILWAYS
                </Typography>
              </Box>
            </Box>

            {/* Center Nav Links */}
            {!isMobile && (
              <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
                {[
                  { label: 'IRCTC Exclusive', icon: <TrainIcon sx={{ fontSize: 16 }} /> },
                  { label: 'Trains', path: '/' },
                  { label: 'PNR Status', path: '/pnr-status' },
                  { label: 'Train Status', path: '/train-status' },
                  { label: 'Holidays', icon: <CardTravel sx={{ fontSize: 16 }} /> },
                  { label: 'Loyalty' },
                ].map((item) => (
                  <Button
                    key={item.label}
                    component={item.path ? Link : 'button'}
                    to={item.path}
                    size="small"
                    startIcon={item.icon}
                    sx={{
                      color: isActive(item.path) ? '#fb7e15' : '#333',
                      fontSize: '0.78rem',
                      fontWeight: isActive(item.path) ? 700 : 500,
                      px: 1.5,
                      minWidth: 'auto',
                      borderBottom: isActive(item.path) ? '2px solid #fb7e15' : '2px solid transparent',
                      borderRadius: 0,
                      '&:hover': {
                        color: '#08246c',
                        backgroundColor: 'transparent',
                        borderBottom: '2px solid #08246c',
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                ))}
              </Box>
            )}

            {/* Right Logo - IRCTC */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {user && (
                <IconButton onClick={handleProfileClick} sx={{ p: 0.5 }}>
                  <Avatar
                    sx={{
                      width: 34, height: 34,
                      backgroundColor: '#08246c',
                      fontSize: '0.85rem', fontWeight: 700,
                    }}
                  >
                    {user.name?.charAt(0).toUpperCase() || 'U'}
                  </Avatar>
                </IconButton>
              )}
              <Box sx={{ textAlign: 'center' }}>
                <Box sx={{
                  width: 40, height: 40, borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: '2px solid #08246c',
                }}>
                  <Typography sx={{ color: '#08246c', fontWeight: 900, fontSize: '0.6rem', lineHeight: 1 }}>
                    IR
                  </Typography>
                </Box>
                <Typography sx={{ color: '#08246c', fontWeight: 800, fontSize: '0.55rem', mt: 0.2 }}>
                  IRCTC
                </Typography>
              </Box>

              {/* Profile Menu */}
              {user && (
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleClose}
                  PaperProps={{
                    sx: { mt: 1.5, minWidth: 200, borderRadius: 1 },
                  }}
                  transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                  anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                >
                  <Box sx={{ px: 2, py: 1.5 }}>
                    <Typography variant="subtitle2" fontWeight={700}>{user.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{user.email}</Typography>
                  </Box>
                  <Divider />
                  <MenuItem onClick={() => { navigate('/profile'); handleClose(); }}>
                    <ListItemIcon><Person fontSize="small" /></ListItemIcon>
                    My Profile
                  </MenuItem>
                  <MenuItem onClick={() => { navigate('/my-bookings'); handleClose(); }}>
                    <ListItemIcon><History fontSize="small" /></ListItemIcon>
                    My Bookings
                  </MenuItem>
                  <Divider />
                  <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                    <ListItemIcon><Logout fontSize="small" color="error" /></ListItemIcon>
                    Logout
                  </MenuItem>
                </Menu>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer anchor="left" open={mobileOpen} onClose={() => setMobileOpen(false)}>
        <Box sx={{ width: 280, pt: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', px: 2, pb: 2 }}>
            <TrainIcon sx={{ fontSize: 28, mr: 1, color: '#08246c' }} />
            <Typography variant="h6" fontWeight={800} sx={{ color: '#08246c' }}>IRCTC</Typography>
          </Box>
          <Divider />
          <List>
            {[
              { label: 'Book Ticket', path: '/', icon: <TrainIcon /> },
              { label: 'PNR Status', path: '/pnr-status', icon: <ConfirmationNumber /> },
              { label: 'Train Status', path: '/train-status', icon: <TrainIcon /> },
              { label: 'My Bookings', path: '/my-bookings', icon: <History />, auth: true },
              { label: 'Profile', path: '/profile', icon: <Person />, auth: true },
            ].map((link) => {
              if (link.auth && !user) return null;
              return (
                <ListItem key={link.path} disablePadding>
                  <ListItemButton
                    component={Link}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    selected={isActive(link.path)}
                  >
                    <ListItemIcon sx={{ color: '#08246c' }}>{link.icon}</ListItemIcon>
                    <ListItemText primary={link.label} />
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;

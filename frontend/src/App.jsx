import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box } from '@mui/material';
import theme from './theme/theme';
import { AuthProvider } from './context/AuthContext';
import { BookingProvider } from './context/BookingContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import SearchResults from './pages/SearchResults';
import Booking from './pages/Booking';
import BookingConfirmation from './pages/BookingConfirmation';
import PnrStatus from './pages/PnrStatus';
import MyBookings from './pages/MyBookings';
import TrainStatus from './pages/TrainStatus';
import Profile from './pages/Profile';
import './assets/styles/global.css';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <BookingProvider>
          <Router>
            <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
              <Navbar />
              <Box component="main" sx={{ flex: 1 }}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/search-results" element={<SearchResults />} />
                  <Route path="/booking" element={
                    <ProtectedRoute><Booking /></ProtectedRoute>
                  } />
                  <Route path="/booking-confirmation" element={
                    <ProtectedRoute><BookingConfirmation /></ProtectedRoute>
                  } />
                  <Route path="/pnr-status" element={<PnrStatus />} />
                  <Route path="/my-bookings" element={
                    <ProtectedRoute><MyBookings /></ProtectedRoute>
                  } />
                  <Route path="/train-status" element={<TrainStatus />} />
                  <Route path="/profile" element={
                    <ProtectedRoute><Profile /></ProtectedRoute>
                  } />
                </Routes>
              </Box>
              <Footer />
            </Box>
          </Router>
        </BookingProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;



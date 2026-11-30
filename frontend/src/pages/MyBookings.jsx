import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, Paper, Grid, Card, CardContent, Button,
  Chip, Divider, Dialog, DialogTitle, DialogContent, DialogActions, Fade,
} from '@mui/material';
import { History, Cancel, Print, Train, CalendarMonth } from '@mui/icons-material';
import { useBooking } from '../context/BookingContext';
import { formatCurrency, formatDate, getClassFullName, getStatusColor } from '../utils/helpers';

const MyBookings = () => {
  const navigate = useNavigate();
  const { getBookings, cancelBooking } = useBooking();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelDialog, setCancelDialog] = useState(null);

  useEffect(() => {
    getBookings()
      .then((data) => setBookings(data))
      .catch(() => setBookings([]))
      .finally(() => setLoading(false));
  }, [getBookings]);

  const handleCancel = async (pnr) => {
    const updated = await cancelBooking(pnr);
    setBookings(updated);
    setCancelDialog(null);
  };

  const upcomingBookings = bookings.filter(b => b.status !== 'Cancelled' && new Date(b.date) >= new Date());
  const pastBookings = bookings.filter(b => b.status === 'Cancelled' || new Date(b.date) < new Date());

  if (bookings.length === 0) {
    return (
      <Box sx={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Paper sx={{ p: 6, textAlign: 'center', maxWidth: 500 }}>
          <History sx={{ fontSize: 80, color: '#ccc', mb: 2 }} />
          <Typography variant="h5" fontWeight={700} gutterBottom>No Bookings Yet</Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            You haven't made any bookings. Start by searching for trains!
          </Typography>
          <Button variant="contained" onClick={() => navigate('/')}>Book Now</Button>
        </Paper>
      </Box>
    );
  }

  const BookingCard = ({ booking }) => (
    <Card sx={{ mb: 2 }}>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2, flexWrap: 'wrap', gap: 1 }}>
          <Box>
            <Typography variant="subtitle1" fontWeight={700}>{booking.trainName}</Typography>
            <Typography variant="caption" color="text.secondary">#{booking.trainNumber} | PNR: {booking.pnr}</Typography>
          </Box>
          <Chip
            label={booking.status}
            sx={{
              backgroundColor: `${getStatusColor(booking.status)}15`,
              color: getStatusColor(booking.status),
              fontWeight: 700,
            }}
          />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 2 }}>
          <Box>
            <Typography variant="h6" fontWeight={700}>{booking.from}</Typography>
            <Typography variant="caption" color="text.secondary">{booking.fromName}</Typography>
          </Box>
          <Train sx={{ color: '#08246c' }} />
          <Box>
            <Typography variant="h6" fontWeight={700}>{booking.to}</Typography>
            <Typography variant="caption" color="text.secondary">{booking.toName}</Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', gap: 3, mb: 2, flexWrap: 'wrap' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <CalendarMonth fontSize="small" color="action" />
            <Typography variant="body2">{formatDate(booking.date)}</Typography>
          </Box>
          <Typography variant="body2">Class: <strong>{getClassFullName(booking.class)}</strong></Typography>
          <Typography variant="body2">Passengers: <strong>{booking.passengers.length}</strong></Typography>
          <Typography variant="body2" fontWeight={700} color="primary">{formatCurrency(booking.fare)}</Typography>
        </Box>

        <Divider sx={{ mb: 2 }} />

        <Box sx={{ display: 'flex', gap: 1 }}>
          {booking.status !== 'Cancelled' && (
            <Button size="small" color="error" variant="outlined" startIcon={<Cancel />}
              onClick={() => setCancelDialog(booking.pnr)}>
              Cancel
            </Button>
          )}
          <Button size="small" variant="outlined" startIcon={<Print />} onClick={() => window.print()}>
            Print
          </Button>
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ background: '#f5f6fa', minHeight: 'calc(100vh - 70px)', py: 4 }}>
      <Container maxWidth="md">
        <Typography variant="h4" fontWeight={800} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <History color="primary" /> My Bookings
        </Typography>

        {upcomingBookings.length > 0 && (
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom color="success.main">
              Upcoming ({upcomingBookings.length})
            </Typography>
            {upcomingBookings.map(b => <BookingCard key={b.pnr} booking={b} />)}
          </Box>
        )}

        {pastBookings.length > 0 && (
          <Box>
            <Typography variant="h6" fontWeight={600} gutterBottom color="text.secondary">
              Past / Cancelled ({pastBookings.length})
            </Typography>
            {pastBookings.map(b => <BookingCard key={b.pnr} booking={b} />)}
          </Box>
        )}

        <Dialog open={!!cancelDialog} onClose={() => setCancelDialog(null)}>
          <DialogTitle>Cancel Booking?</DialogTitle>
          <DialogContent>
            <Typography>Are you sure you want to cancel this booking? Refund will be processed as per cancellation policy.</Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setCancelDialog(null)}>No, Keep</Button>
            <Button color="error" variant="contained" onClick={() => handleCancel(cancelDialog)}>Yes, Cancel</Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default MyBookings;

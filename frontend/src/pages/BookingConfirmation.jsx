import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, Paper, Button, Chip, Divider, Grid, Card, CardContent, Fade,
} from '@mui/material';
import { CheckCircle, Print, Home, History, Train, QrCode2 } from '@mui/icons-material';
import { useBooking } from '../context/BookingContext';
import { formatCurrency, formatDate, getClassFullName, getStatusColor } from '../utils/helpers';

const BookingConfirmation = () => {
  const navigate = useNavigate();
  const { currentBooking } = useBooking();

  if (!currentBooking) {
    navigate('/');
    return null;
  }

  const handlePrint = () => window.print();

  return (
    <Box sx={{ background: '#f5f6fa', minHeight: 'calc(100vh - 70px)', py: 4 }}>
      <Container maxWidth="md">
        <Fade in timeout={800}>
          <Box>
            {/* Success Animation */}
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Box
                sx={{
                  width: 100, height: 100, borderRadius: '50%', mx: 'auto', mb: 2,
                  background: 'linear-gradient(135deg, #27ae60, #2ecc71)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  animation: 'pulse 2s ease-in-out infinite',
                  '@keyframes pulse': {
                    '0%, 100%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(39,174,96,0.4)' },
                    '50%': { transform: 'scale(1.05)', boxShadow: '0 0 0 20px rgba(39,174,96,0)' },
                  },
                }}
              >
                <CheckCircle sx={{ fontSize: 56, color: 'white' }} />
              </Box>
              <Typography variant="h4" fontWeight={800} gutterBottom>Booking Confirmed!</Typography>
              <Typography variant="body1" color="text.secondary">
                Your ticket has been booked successfully
              </Typography>
            </Box>

            {/* E-Ticket */}
            <Paper sx={{ overflow: 'hidden', mb: 3 }} id="printable-ticket">
              {/* Ticket Header */}
              <Box sx={{ background: 'linear-gradient(135deg, #08246c, #1a3a7a)', p: 3, color: 'white' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Train sx={{ fontSize: 30 }} />
                    <Box>
                      <Typography variant="h6" fontWeight={700}>IRCTC E-Ticket</Typography>
                      <Typography variant="caption" sx={{ opacity: 0.8 }}>Indian Railways</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ textAlign: 'right' }}>
                    <Typography variant="caption" sx={{ opacity: 0.7 }}>PNR Number</Typography>
                    <Typography variant="h5" fontWeight={800} sx={{ letterSpacing: 2 }}>
                      {currentBooking.pnr}
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <Box sx={{ p: 3 }}>
                {/* Train Info */}
                <Grid container spacing={3} sx={{ mb: 3 }}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="caption" color="text.secondary">Train</Typography>
                    <Typography variant="body1" fontWeight={700}>
                      {currentBooking.trainName} ({currentBooking.trainNumber})
                    </Typography>
                  </Grid>
                  <Grid size={{ xs: 6, sm: 3 }}>
                    <Typography variant="caption" color="text.secondary">Date</Typography>
                    <Typography variant="body1" fontWeight={600}>{formatDate(currentBooking.date)}</Typography>
                  </Grid>
                  <Grid size={{ xs: 6, sm: 3 }}>
                    <Typography variant="caption" color="text.secondary">Class</Typography>
                    <Typography variant="body1" fontWeight={600}>{getClassFullName(currentBooking.class)}</Typography>
                  </Grid>
                </Grid>

                {/* Journey */}
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', mb: 3, py: 2, background: '#f8f9fa', borderRadius: 2 }}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="caption" color="text.secondary">From</Typography>
                    <Typography variant="h6" fontWeight={800}>{currentBooking.from}</Typography>
                    <Typography variant="body2">{currentBooking.fromName}</Typography>
                  </Box>
                  <Box sx={{ px: 3 }}>
                    <Train sx={{ color: '#08246c', fontSize: 28 }} />
                  </Box>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="caption" color="text.secondary">To</Typography>
                    <Typography variant="h6" fontWeight={800}>{currentBooking.to}</Typography>
                    <Typography variant="body2">{currentBooking.toName}</Typography>
                  </Box>
                </Box>

                <Divider sx={{ mb: 2 }} />

                {/* Passengers */}
                <Typography variant="subtitle2" fontWeight={700} gutterBottom>Passenger Details</Typography>
                {currentBooking.passengers.map((p, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      py: 1.5, borderBottom: idx < currentBooking.passengers.length - 1 ? '1px solid #eee' : 'none',
                    }}
                  >
                    <Box>
                      <Typography variant="body2" fontWeight={600}>
                        {idx + 1}. {p.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {p.gender}, {p.age} yrs | Berth: {p.berth}
                      </Typography>
                    </Box>
                    <Chip
                      label={p.status}
                      size="small"
                      sx={{
                        backgroundColor: '#27ae6015',
                        color: '#27ae60',
                        fontWeight: 600,
                      }}
                    />
                  </Box>
                ))}

                <Divider sx={{ my: 2 }} />

                {/* Total Fare */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Booking Status</Typography>
                    <Box>
                      <Chip
                        label={currentBooking.status}
                        sx={{ backgroundColor: `${getStatusColor(currentBooking.status)}15`, color: getStatusColor(currentBooking.status), fontWeight: 700 }}
                      />
                    </Box>
                  </Box>
                  <Box sx={{ textAlign: 'right' }}>
                    <Typography variant="caption" color="text.secondary">Total Fare</Typography>
                    <Typography variant="h5" fontWeight={800} color="primary">
                      {formatCurrency(currentBooking.fare)}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Paper>

            {/* Actions */}
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button variant="contained" startIcon={<Print />} onClick={handlePrint}>
                Print Ticket
              </Button>
              <Button variant="outlined" startIcon={<History />} onClick={() => navigate('/my-bookings')}>
                My Bookings
              </Button>
              <Button variant="outlined" startIcon={<Home />} onClick={() => navigate('/')}>
                Home
              </Button>
            </Box>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
};

export default BookingConfirmation;
